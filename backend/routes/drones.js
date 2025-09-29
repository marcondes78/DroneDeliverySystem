// 🟨 routes/drones.js
import express from 'express';
import { DroneController } from '../backend/controllers/DroneController.js';

const router = express.Router();
const droneController = new DroneController();

// GET /drones - Listar todos os drones
router.get('/', (req, res) => droneController.listarDrones(req, res));

// GET /drones/status - Status dos drones
router.get('/status', (req, res) => droneController.getStatus(req, res));

// POST /drones - Adicionar novo drone
router.post('/', (req, res) => droneController.adicionarDrone(req, res));

// GET /drones/:id - Obter drone específico
router.get('/:id', (req, res) => droneController.getDrone(req, res));

export default router;