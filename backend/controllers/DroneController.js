// 🟨 controllers/DroneController.js
import { DroneDeliverySystem } from '../services/DroneDeliverySystem.js';

export class DroneController {
  constructor() {
    this.deliverySystem = new DroneDeliverySystem();
    // Inicializar alguns drones de exemplo
    this.inicializarDronesExemplo();
  }

  inicializarDronesExemplo() {
    this.deliverySystem.adicionarDrone(5, 20, 40);
    this.deliverySystem.adicionarDrone(3, 15, 35);
    this.deliverySystem.adicionarDrone(7, 25, 45);
  }

  listarDrones(req, res) {
    try {
      const drones = this.deliverySystem.drones;
      res.json({ drones });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  getStatus(req, res) {
    try {
      const status = this.deliverySystem.getStatusDrones();
      res.json({ drones: status });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  adicionarDrone(req, res) {
    try {
      const { capacidadeKg, alcanceKm, velocidadeKmH } = req.body;
      
      if (!capacidadeKg || !alcanceKm) {
        return res.status(400).json({ 
          error: 'Capacidade e alcance são obrigatórios' 
        });
      }

      const drone = this.deliverySystem.adicionarDrone(
        capacidadeKg, 
        alcanceKm, 
        velocidadeKmH
      );

      res.status(201).json({
        message: 'Drone adicionado com sucesso',
        drone: {
          id: drone.id,
          capacidadeKg: drone.capacidadeKg,
          alcanceKm: drone.alcanceKm,
          velocidadeKmH: drone.velocidadeKmH
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  getDrone(req, res) {
    try {
      const droneId = parseInt(req.params.id);
      const drone = this.deliverySystem.drones.find(d => d.id === droneId);
      
      if (!drone) {
        return res.status(404).json({ error: 'Drone não encontrado' });
      }

      res.json({ drone });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}