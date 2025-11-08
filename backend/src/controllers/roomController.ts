import { Request, Response } from 'express';
import { prisma } from '../index';

// GET /api/rooms - Obtener todas las habitaciones
export const getAllRooms = async (req: Request, res: Response): Promise<void> => {
  try {
    const habitaciones = await prisma.habitacion.findMany({
      include: {
        tipoHabitacion: true
      },
      orderBy: { numero: 'asc' }
    });

    // Transformar datos para el frontend
    const roomsFormatted = habitaciones.map((habitacion: any) => ({
      id: habitacion.habitacionId.toString(),
      number: habitacion.numero,
      type: habitacion.tipoHabitacion?.nombre || 'Sin tipo',
      capacity: habitacion.tipoHabitacion?.capacidadMax || 0,
      pricePerNight: 1200, // Precio por defecto, después se obtiene de tarifas
      amenities: ['WiFi', 'TV', 'Aire Acondicionado'], // Amenidades por defecto
      isOccupied: habitacion.estado === 'Ocupada',
      status: habitacion.estado,
      location: habitacion.ubicacion || '',
      description: habitacion.tipoHabitacion?.descripcion || ''
    }));

    res.json({
      success: true,
      data: roomsFormatted,
      total: roomsFormatted.length,
      message: 'Habitaciones obtenidas exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener habitaciones:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudieron obtener las habitaciones'
    });
  }
};

// GET /api/rooms/:id - Obtener detalles de una habitación específica
export const getRoomById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    if (!id) {
      res.status(400).json({
        success: false,
        error: 'ID de habitación requerido',
        message: 'Debe proporcionar un ID de habitación válido'
      });
      return;
    }

    const habitacionId = parseInt(id);

    if (isNaN(habitacionId)) {
      res.status(400).json({
        success: false,
        error: 'ID de habitación inválido',
        message: 'El ID debe ser un número válido'
      });
      return;
    }

    const habitacion = await prisma.habitacion.findUnique({
      where: { habitacionId },
      include: {
        tipoHabitacion: {
          include: {
            tarifas: {
              orderBy: { fechaInicio: 'desc' }
            }
          }
        },
        reservaciones: {
          include: {
            cliente: {
              select: {
                clienteId: true,
                nombre: true,
                apellido: true,
                email: true,
                telefono: true
              }
            }
          },
          orderBy: { fechaEntrada: 'desc' },
          take: 10 // Últimas 10 reservaciones
        }
      }
    });

    if (!habitacion) {
      res.status(404).json({
        success: false,
        error: 'Habitación no encontrada',
        message: `No existe una habitación con ID ${habitacionId}`
      });
      return;
    }

    // Formatear respuesta detallada
    const roomDetailed = {
      id: habitacion.habitacionId.toString(),
      number: habitacion.numero,
      type: habitacion.tipoHabitacion?.nombre || 'Sin tipo',
      capacity: habitacion.tipoHabitacion?.capacidadMax || 0,
      status: habitacion.estado,
      location: habitacion.ubicacion || '',
      description: habitacion.tipoHabitacion?.descripcion || '',
      
      // Tarifas disponibles
      rates: habitacion.tipoHabitacion?.tarifas.map((tarifa: any) => ({
        id: tarifa.tarifaId,
        name: tarifa.nombre,
        pricePerNight: tarifa.precioNoche,
        validFrom: tarifa.fechaInicio,
        validTo: tarifa.fechaFin
      })) || [],

      // Historial de reservaciones
      reservations: habitacion.reservaciones.map((reserva: any) => ({
        id: reserva.reservacionId,
        checkIn: reserva.fechaEntrada,
        checkOut: reserva.fechaSalida,
        guests: reserva.numHuespedes,
        status: reserva.estado,
        totalPrice: reserva.precioAcordado,
        guest: {
          name: `${reserva.cliente.nombre} ${reserva.cliente.apellido || ''}`.trim(),
          email: reserva.cliente.email,
          phone: reserva.cliente.telefono
        }
      })),

      // Estado actual
      isAvailable: habitacion.estado === 'Disponible',
      isOccupied: habitacion.estado === 'Ocupada',
      needsCleaning: habitacion.estado === 'Limpieza',
      needsMaintenance: habitacion.estado === 'Mantenimiento'
    };

    res.json({
      success: true,
      data: roomDetailed,
      message: 'Detalles de habitación obtenidos exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener detalles de habitación:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudieron obtener los detalles de la habitación'
    });
  }
};

// GET /api/rooms/available - Obtener habitaciones disponibles
export const getAvailableRooms = async (req: Request, res: Response): Promise<void> => {
  try {
    const { checkIn, checkOut, guests } = req.query;

    let whereClause: any = {
      estado: 'Disponible'
    };

    // Si se especifica número de huéspedes, filtrar por capacidad
    if (guests && !isNaN(Number(guests))) {
      whereClause.tipoHabitacion = {
        capacidadMax: {
          gte: Number(guests)
        }
      };
    }

    // Si se especifican fechas, verificar disponibilidad
    if (checkIn && checkOut) {
      const fechaEntrada = new Date(checkIn as string);
      const fechaSalida = new Date(checkOut as string);

      if (isNaN(fechaEntrada.getTime()) || isNaN(fechaSalida.getTime())) {
        res.status(400).json({
          success: false,
          error: 'Fechas inválidas',
          message: 'Las fechas de entrada y salida deben ser válidas'
        });
        return;
      }

      // Excluir habitaciones con reservaciones que se traslapen
      whereClause.reservaciones = {
        none: {
          AND: [
            { estado: { in: ['Confirmada', 'CheckIn'] } },
            {
              OR: [
                {
                  AND: [
                    { fechaEntrada: { lte: fechaSalida } },
                    { fechaSalida: { gte: fechaEntrada } }
                  ]
                }
              ]
            }
          ]
        }
      };
    }

    const habitacionesDisponibles = await prisma.habitacion.findMany({
      where: whereClause,
      include: {
        tipoHabitacion: {
          include: {
            tarifas: {
              where: {
                OR: [
                  { fechaInicio: null },
                  { fechaInicio: { lte: new Date() } }
                ],
                AND: [
                  {
                    OR: [
                      { fechaFin: null },
                      { fechaFin: { gte: new Date() } }
                    ]
                  }
                ]
              },
              orderBy: { fechaInicio: 'desc' },
              take: 1
            }
          }
        }
      },
      orderBy: [
        { tipoHabitacion: { nombre: 'asc' } },
        { numero: 'asc' }
      ]
    });

    const availableRooms = habitacionesDisponibles.map((habitacion: any) => ({
      id: habitacion.habitacionId.toString(),
      number: habitacion.numero,
      type: habitacion.tipoHabitacion?.nombre || 'Sin tipo',
      capacity: habitacion.tipoHabitacion?.capacidadMax || 0,
      pricePerNight: habitacion.tipoHabitacion?.tarifas[0]?.precioNoche || 0,
      location: habitacion.ubicacion || '',
      description: habitacion.tipoHabitacion?.descripcion || ''
    }));

    res.json({
      success: true,
      data: availableRooms,
      total: availableRooms.length,
      filters: {
        checkIn: checkIn || null,
        checkOut: checkOut || null,
        guests: guests ? Number(guests) : null
      },
      message: 'Habitaciones disponibles obtenidas exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener habitaciones disponibles:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudieron obtener las habitaciones disponibles'
    });
  }
};

// PATCH /api/rooms/:id/status - Actualizar estado de una habitación
export const updateRoomStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const estadosValidos = ['Disponible', 'Ocupada', 'Limpieza', 'Mantenimiento'];

    if (!id) {
      res.status(400).json({
        success: false,
        error: 'ID de habitación requerido',
        message: 'Debe proporcionar un ID de habitación válido'
      });
      return;
    }

    if (!status || !estadosValidos.includes(status)) {
      res.status(400).json({
        success: false,
        error: 'Estado inválido',
        message: `El estado debe ser uno de: ${estadosValidos.join(', ')}`
      });
      return;
    }

    const habitacionId = parseInt(id);
    if (isNaN(habitacionId)) {
      res.status(400).json({
        success: false,
        error: 'ID inválido',
        message: 'El ID debe ser un número válido'
      });
      return;
    }

    const habitacionActualizada = await prisma.habitacion.update({
      where: { habitacionId },
      data: { estado: status },
      include: {
        tipoHabitacion: true
      }
    });

    res.json({
      success: true,
      data: {
        id: habitacionActualizada.habitacionId.toString(),
        number: habitacionActualizada.numero,
        type: habitacionActualizada.tipoHabitacion?.nombre || 'Sin tipo',
        status: habitacionActualizada.estado,
        location: habitacionActualizada.ubicacion || '',
        updatedAt: new Date()
      },
      message: 'Estado de habitación actualizado exitosamente'
    });

  } catch (error: any) {
    if (error?.code === 'P2025') {
      res.status(404).json({
        success: false,
        error: 'Habitación no encontrada',
        message: 'No existe una habitación con el ID especificado'
      });
      return;
    }

    console.error('Error al actualizar estado de habitación:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudo actualizar el estado de la habitación'
    });
  }
};