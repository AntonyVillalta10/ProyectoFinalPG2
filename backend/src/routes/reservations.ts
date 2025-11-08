import { Router } from 'express';
import {
  getAllReservations,
  createReservation
} from '../controllers/reservationController';

const router = Router();

// GET /api/reservations - Obtener todas las reservaciones
router.get('/', getAllReservations);

// POST /api/reservations - Crear nueva reservación
router.post('/', createReservation);

export default router;