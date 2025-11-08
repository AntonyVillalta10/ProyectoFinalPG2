import { Router } from 'express';
import { 
  createOrder, 
  getAllOrders, 
  getOrderById, 
  updateOrderStatus 
} from '../controllers/orderController';

const router = Router();

// GET /api/orders - Obtener todas las comandas
router.get('/', getAllOrders);

// POST /api/orders - Crear nueva comanda
router.post('/', createOrder);

// GET /api/orders/:id - Obtener detalles de una comanda específica
router.get('/:id', getOrderById);

// PATCH /api/orders/:id/status - Actualizar estado de una comanda
router.patch('/:id/status', updateOrderStatus);

export default router;