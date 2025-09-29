// models/Entrega.js
export class Entrega {
  constructor(drone, pedidos) {
    this.id = Math.random().toString(36).substr(2, 9);
    this.drone = drone;
    this.pedidos = pedidos;
    this.rota = [];
    this.distanciaTotal = 0;
    this.tempoEstimado = 0;
    this.estado = 'planejada'; // planejada, em_andamento, concluida
    this.timestampInicio = null;
    this.timestampFim = null;
  }
}