import { Request, Response } from 'express';
import { prisma } from '../index';

// POST /api/orders - Crear nueva comanda
export const createOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const { 
      usuarioId,
      mesaNumero, 
      items,
      notas
    } = req.body;

    // Validaciones básicas
    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Se requiere al menos un item en la comanda'
      });
      return;
    }

    // Verificar que el usuario existe si se proporciona
    if (usuarioId) {
      const usuario = await prisma.usuario.findUnique({
        where: { usuarioId: parseInt(usuarioId) }
      });

      if (!usuario) {
        res.status(404).json({
          success: false,
          error: 'Usuario no encontrado',
          message: `No existe un usuario con ID ${usuarioId}`
        });
        return;
      }
    }

    // Verificar que todos los productos existen y están disponibles
    const productIds = items.map((item: any) => parseInt(item.menuProductoId));
    const productos = await prisma.menuProducto.findMany({
      where: {
        menuProductoId: { in: productIds },
        disponible: true
      }
    });

    if (productos.length !== productIds.length) {
      res.status(400).json({
        success: false,
        error: 'Productos no válidos',
        message: 'Algunos productos no existen o no están disponibles'
      });
      return;
    }

    // Calcular los items con precios
    const itemsConPrecios = items.map((item: any) => {
      const producto = productos.find((p: any) => p.menuProductoId === parseInt(item.menuProductoId));
      const precioUnitario = parseFloat(producto!.precioVenta.toString());
      
      return {
        menuProductoId: parseInt(item.menuProductoId),
        cantidad: item.cantidad,
        precioUnitario: precioUnitario,
        notas: item.notas || null
      };
    });

    // Crear la comanda en una transacción
    const nuevaComanda = await prisma.$transaction(async (tx: any) => {
      // Crear la comanda principal
      const comanda = await tx.comanda.create({
        data: {
          usuarioId: usuarioId ? parseInt(usuarioId) : null,
          mesaNumero: mesaNumero ? parseInt(mesaNumero) : null,
          fechaHora: new Date(),
          estado: 'Abierta'
        }
      });

      // Crear los items de la comanda
      const comandaItems = await Promise.all(
        itemsConPrecios.map((item: any) =>
          tx.comandaItem.create({
            data: {
              comandaId: comanda.comandaId,
              menuProductoId: item.menuProductoId,
              cantidad: item.cantidad,
              precioUnitario: item.precioUnitario,
              notas: item.notas
            }
          })
        )
      );

      return { comanda, comandaItems };
    });

    res.status(201).json({
      success: true,
      data: {
        orderId: nuevaComanda.comanda.comandaId.toString(),
        status: nuevaComanda.comanda.estado,
        mesaNumero: nuevaComanda.comanda.mesaNumero,
        itemCount: items.length,
        createdAt: nuevaComanda.comanda.fechaHora
      },
      message: 'Comanda creada exitosamente'
    });

  } catch (error) {
    console.error('Error al crear comanda:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudo crear la comanda'
    });
  }
};

// GET /api/orders - Obtener todas las comandas
export const getAllOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, usuarioId, date } = req.query;

    let whereClause: any = {};

    // Filtrar por estado
    if (status && typeof status === 'string') {
      whereClause.estado = status;
    }

    // Filtrar por usuario
    if (usuarioId && !isNaN(Number(usuarioId))) {
      whereClause.usuarioId = Number(usuarioId);
    }

    // Filtrar por fecha
    if (date && typeof date === 'string') {
      const fechaInicio = new Date(date);
      const fechaFin = new Date(date);
      fechaFin.setHours(23, 59, 59, 999);

      if (!isNaN(fechaInicio.getTime())) {
        whereClause.fechaHora = {
          gte: fechaInicio,
          lte: fechaFin
        };
      }
    }

    const comandas = await prisma.comanda.findMany({
      where: whereClause,
      include: {
        usuario: {
          select: {
            usuarioId: true,
            nombre: true,
            apellido: true,
            email: true
          }
        },
        comandaItems: {
          include: {
            menuProducto: {
              select: {
                menuProductoId: true,
                nombre: true,
                precioVenta: true
              }
            }
          }
        }
      },
      orderBy: { fechaHora: 'desc' }
    });

    const orders = comandas.map((comanda: any) => ({
      id: comanda.comandaId.toString(),
      user: comanda.usuario ? {
        id: comanda.usuario.usuarioId.toString(),
        name: `${comanda.usuario.nombre} ${comanda.usuario.apellido || ''}`.trim(),
        email: comanda.usuario.email
      } : null,
      mesaNumero: comanda.mesaNumero,
      items: comanda.comandaItems.map((item: any) => ({
        id: item.comandaItemId.toString(),
        productId: item.menuProducto.menuProductoId.toString(),
        productName: item.menuProducto.nombre,
        quantity: item.cantidad,
        unitPrice: parseFloat(item.precioUnitario?.toString() || item.menuProducto.precioVenta.toString()),
        notes: item.notas
      })),
      status: comanda.estado,
      createdAt: comanda.fechaHora,
      itemCount: comanda.comandaItems.length
    }));

    res.json({
      success: true,
      data: orders,
      total: orders.length,
      filters: {
        status: status || null,
        usuarioId: usuarioId || null,
        date: date || null
      },
      message: 'Comandas obtenidas exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener comandas:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudieron obtener las comandas'
    });
  }
};

// GET /api/orders/:id - Obtener detalles de una comanda específica
export const getOrderById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    if (!id) {
      res.status(400).json({
        success: false,
        error: 'ID de comanda requerido',
        message: 'Debe proporcionar un ID de comanda válido'
      });
      return;
    }

    const comandaId = parseInt(id);

    if (isNaN(comandaId)) {
      res.status(400).json({
        success: false,
        error: 'ID de comanda inválido',
        message: 'El ID debe ser un número válido'
      });
      return;
    }

    const comanda = await prisma.comanda.findUnique({
      where: { comandaId },
      include: {
        usuario: {
          select: {
            usuarioId: true,
            nombre: true,
            apellido: true,
            email: true
          }
        },
        comandaItems: {
          include: {
            menuProducto: {
              select: {
                menuProductoId: true,
                nombre: true,
                descripcion: true,
                categoria: true,
                precioVenta: true
              }
            }
          }
        }
      }
    });

    if (!comanda) {
      res.status(404).json({
        success: false,
        error: 'Comanda no encontrada',
        message: `No existe una comanda con ID ${comandaId}`
      });
      return;
    }

    const orderDetail = {
      id: comanda.comandaId.toString(),
      user: comanda.usuario ? {
        id: comanda.usuario.usuarioId.toString(),
        name: `${comanda.usuario.nombre} ${comanda.usuario.apellido || ''}`.trim(),
        email: comanda.usuario.email
      } : null,
      mesaNumero: comanda.mesaNumero,
      items: comanda.comandaItems.map((item: any) => ({
        id: item.comandaItemId.toString(),
        product: {
          id: item.menuProducto.menuProductoId.toString(),
          name: item.menuProducto.nombre,
          description: item.menuProducto.descripcion || '',
          category: item.menuProducto.categoria || 'Sin categoría',
          basePrice: parseFloat(item.menuProducto.precioVenta.toString())
        },
        quantity: item.cantidad,
        unitPrice: parseFloat(item.precioUnitario?.toString() || item.menuProducto.precioVenta.toString()),
        notes: item.notas
      })),
      status: comanda.estado,
      createdAt: comanda.fechaHora,
      itemCount: comanda.comandaItems.length
    };

    res.json({
      success: true,
      data: orderDetail,
      message: 'Detalles de comanda obtenidos exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener detalles de comanda:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudieron obtener los detalles de la comanda'
    });
  }
};

// PATCH /api/orders/:id/status - Actualizar estado de una comanda
export const updateOrderStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const estadosValidos = ['Abierta', 'Cerrada', 'Cancelada'];

    if (!id) {
      res.status(400).json({
        success: false,
        error: 'ID de comanda requerido',
        message: 'Debe proporcionar un ID de comanda válido'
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

    const comandaId = parseInt(id);
    if (isNaN(comandaId)) {
      res.status(400).json({
        success: false,
        error: 'ID inválido',
        message: 'El ID debe ser un número válido'
      });
      return;
    }

    const comandaActualizada = await prisma.comanda.update({
      where: { comandaId },
      data: { estado: status },
      select: {
        comandaId: true,
        estado: true,
        fechaHora: true,
        mesaNumero: true
      }
    });

    res.json({
      success: true,
      data: {
        id: comandaActualizada.comandaId.toString(),
        status: comandaActualizada.estado,
        updatedAt: new Date()
      },
      message: 'Estado de comanda actualizado exitosamente'
    });

  } catch (error: any) {
    if (error?.code === 'P2025') {
      res.status(404).json({
        success: false,
        error: 'Comanda no encontrada',
        message: 'No existe una comanda con el ID especificado'
      });
      return;
    }

    console.error('Error al actualizar estado de comanda:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudo actualizar el estado de la comanda'
    });
  }
};