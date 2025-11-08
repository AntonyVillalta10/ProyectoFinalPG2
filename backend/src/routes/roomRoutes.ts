import { Router } from 'express';
import { 
  getAllRooms, 
  getRoomById, 
  getAvailableRooms,
  updateRoomStatus
} from '../controllers/roomController';

const router = Router();

// GET /api/rooms - Obtener todas las habitaciones
router.get('/', getAllRooms);

// GET /api/rooms/available - Obtener habitaciones disponibles (ANTES de /:id)
router.get('/available', getAvailableRooms);

// GET /api/rooms/:id - Obtener detalles de una habitación específica
router.get('/:id', getRoomById);

// PATCH /api/rooms/:id/status - Actualizar estado de una habitación
router.patch('/:id/status', updateRoomStatus);

export { router as roomRoutes };