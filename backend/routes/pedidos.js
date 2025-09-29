// 🟨 routes/pedidos.js
import express from 'express';
import { PedidoController } from '../backend/controllers/PedidoController.js';

const router = express.Router();
const pedidoController = new PedidoController();

router.post('/', (req, res) => pedidoController.criarPedido(req, res));
router.get('/', (req, res) => pedidoController.listarPedidos(req, res));
router.get('/fila', (req, res) => pedidoController.getFila(req, res));

export default router;