import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// POST /api/reservations - Crear nueva reservación (simplificado)
export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      roomId,
      checkIn,
      checkOut,
      guests,
      notes,
      clientData
    } = req.body;

    // Validaciones básicas
    if (!roomId || !checkIn || !checkOut || !guests || !clientData) {
      res.status(400).json({
        success: false,
        error: 'Faltan datos requeridos para la reservación'
      });
      return;
    }

    // Validar fechas
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
      res.status(400).json({
        success: false,
        error: 'La fecha de check-in no puede ser anterior a hoy'
      });
      return;
    }

    if (checkOutDate <= checkInDate) {
      res.status(400).json({
        success: false,
        error: 'La fecha de check-out debe ser posterior a la fecha de check-in'
      });
      return;
    }

    // Verificar disponibilidad de la habitación
    const room = await prisma.habitacion.findUnique({
      where: { habitacionId: parseInt(roomId) }
    });

    if (!room) {
      res.status(404).json({
        success: false,
        error: 'Habitación no encontrada'
      });
      return;
    }

    // Verificar o crear cliente
    let client;
    try {
      // Buscar si ya existe un cliente con ese email
      const existingClient = await prisma.cliente.findFirst({
        where: { email: clientData.email }
      });

      if (existingClient) {
        client = existingClient;
      } else {
        // Crear nuevo cliente
        client = await prisma.cliente.create({
          data: {
            nombre: clientData.fullName || clientData.name || 'Cliente',
            email: clientData.email,
            telefono: clientData.phone || '',
            fechaRegistro: new Date(),
            notas: notes || null
          }
        });
      }
    } catch (error) {
      console.error('Error managing client:', error);
      res.status(500).json({
        success: false,
        error: 'Error al gestionar los datos del cliente'
      });
      return;
    }

    // Calcular precio (usar un precio base si no hay tarifas)
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
    const pricePerNight = 100; // Precio base
    const totalAmount = nights * pricePerNight;

    try {
      // Crear la reservación
      const reservation = await prisma.reservacion.create({
        data: {
          habitacionId: parseInt(roomId),
          clienteId: client.clienteId,
          fechaEntrada: checkInDate,
          fechaSalida: checkOutDate,
          numHuespedes: parseInt(guests),
          precioAcordado: totalAmount,
          estado: 'Confirmada',
          fechaReserva: new Date()
        }
      });

      res.status(201).json({
        success: true,
        message: 'Reservación creada exitosamente',
        data: {
          id: reservation.reservacionId.toString(),
          roomNumber: room.numero,
          clientName: client.nombre,
          checkIn: reservation.fechaEntrada,
          checkOut: reservation.fechaSalida,
          guests: reservation.numHuespedes,
          totalAmount: parseFloat(reservation.precioAcordado?.toString() || '0'),
          status: reservation.estado,
          nights: nights
        }
      });

    } catch (reservationError) {
      console.error('Error creating reservation:', reservationError);
      res.status(500).json({
        success: false,
        error: 'Error al crear la reservación'
      });
    }

  } catch (error) {
    console.error('Error in createReservation:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor al crear la reservación'
    });
  }
};

// GET /api/reservations - Obtener todas las reservaciones (simplificado)
export const getAllReservations = async (req: Request, res: Response): Promise<void> => {
  try {
    const reservations = await prisma.reservacion.findMany({
      include: {
        cliente: true,
        habitacion: true
      },
      orderBy: {
        fechaReserva: 'desc'
      }
    });

    const formattedReservations = reservations.map((reservation: any) => ({
      id: reservation.reservacionId.toString(),
      roomNumber: reservation.habitacion.numero,
      clientName: reservation.cliente.nombre,
      checkIn: reservation.fechaEntrada,
      checkOut: reservation.fechaSalida,
      guests: reservation.numHuespedes,
      totalAmount: parseFloat(reservation.precioAcordado?.toString() || '0'),
      status: reservation.estado,
      reservationDate: reservation.fechaReserva
    }));

    res.json({
      success: true,
      data: formattedReservations
    });
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor al obtener reservaciones'
    });
  }
};