// models/Drone.js
export class Drone {
  constructor(id, capacidadeKg, alcanceKm, velocidadeKmH = 40) {
    this.id = id;
    this.capacidadeKg = capacidadeKg;
    this.alcanceKm = alcanceKm;
    this.velocidadeKmH = velocidadeKmH;
    this.bateria = 100; // porcentagem
    this.estado = 'idle'; // idle, carregando, em_voo, entregando, retornando
    this.localizacaoAtual = { x: 0, y: 0 }; // base
    this.cargaAtual = [];
    this.historicoVoos = [];
    this.timestampEstado = Date.now();
  }
}
