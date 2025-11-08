import { Request, Response } from 'express';
import { prisma } from '../index';

// GET /api/menu - Obtener todos los productos del menú
export const getAllMenuItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, available } = req.query;

    let whereClause: any = {};

    // Filtrar por categoría si se especifica
    if (category && typeof category === 'string') {
      whereClause.categoria = category;
    }

    // Filtrar por disponibilidad
    if (available !== undefined) {
      whereClause.disponible = available === 'true';
    }

    const productos = await prisma.menuProducto.findMany({
      where: whereClause,
      orderBy: [
        { categoria: 'asc' },
        { nombre: 'asc' }
      ]
    });

    const menuItems = productos.map((producto: any) => ({
      id: producto.menuProductoId.toString(),
      name: producto.nombre,
      description: producto.descripcion || '',
      price: parseFloat(producto.precioVenta.toString()),
      category: producto.categoria || 'Sin categoría',
      available: producto.disponible,
      image: null // Por ahora sin imágenes
    }));

    // Agrupar por categorías
    const menuByCategory = menuItems.reduce((acc: any, item: any) => {
      const category = item.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        items: menuItems,
        byCategory: menuByCategory,
        categories: Object.keys(menuByCategory)
      },
      total: menuItems.length,
      filters: {
        category: category || null,
        available: available || null
      },
      message: 'Menú obtenido exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener menú:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudo obtener el menú'
    });
  }
};

// GET /api/menu/:id - Obtener detalles de un producto específico
export const getMenuItemById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    if (!id) {
      res.status(400).json({
        success: false,
        error: 'ID de producto requerido',
        message: 'Debe proporcionar un ID de producto válido'
      });
      return;
    }

    const menuProductoId = parseInt(id);

    if (isNaN(menuProductoId)) {
      res.status(400).json({
        success: false,
        error: 'ID de producto inválido',
        message: 'El ID debe ser un número válido'
      });
      return;
    }

    const producto = await prisma.menuProducto.findUnique({
      where: { menuProductoId }
    });

    if (!producto) {
      res.status(404).json({
        success: false,
        error: 'Producto no encontrado',
        message: `No existe un producto con ID ${menuProductoId}`
      });
      return;
    }

    const menuItem = {
      id: producto.menuProductoId.toString(),
      name: producto.nombre,
      description: producto.descripcion || '',
      price: parseFloat(producto.precioVenta.toString()),
      category: producto.categoria || 'Sin categoría',
      available: producto.disponible,
      nutritionalInfo: {
        calories: null, // Datos nutricionales podrían agregarse después
        protein: null,
        carbs: null,
        fat: null
      }
    };

    res.json({
      success: true,
      data: menuItem,
      message: 'Producto obtenido exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener producto del menú:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudo obtener el producto'
    });
  }
};

// GET /api/menu/categories - Obtener todas las categorías
export const getMenuCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    // Obtener categorías distintas de la tabla MenuProducto
    const categoriasResult = await prisma.menuProducto.groupBy({
      by: ['categoria'],
      _count: {
        categoria: true
      },
      where: {
        disponible: true,
        categoria: {
          not: null
        }
      }
    });

    const categories = categoriasResult.map((item: any, index: number) => ({
      id: (index + 1).toString(),
      name: item.categoria || 'Sin categoría',
      description: `Productos de ${item.categoria}`,
      availableItems: item._count.categoria
    }));

    res.json({
      success: true,
      data: categories,
      total: categories.length,
      message: 'Categorías obtenidas exitosamente'
    });

  } catch (error) {
    console.error('Error al obtener categorías:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: 'No se pudieron obtener las categorías'
    });
  }
};