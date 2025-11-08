import { Router } from 'express';
import { 
  getAllMenuItems, 
  getMenuItemById, 
  getMenuCategories 
} from '../controllers/menuController';

const router = Router();

// GET /api/menu - Obtener todos los productos del menú
router.get('/', getAllMenuItems);

// GET /api/menu/categories - Obtener todas las categorías
router.get('/categories', getMenuCategories);

// GET /api/menu/:id - Obtener detalles de un producto específico
router.get('/:id', getMenuItemById);

export default router;