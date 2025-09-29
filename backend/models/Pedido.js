// models/Pedido.js
export class Pedido {
  constructor(id, localizacao, peso, prioridade = 'media') {
    this.id = id;
    this.localizacao = localizacao; // {x, y}
    this.peso = peso; // kg
    this.prioridade = prioridade; // baixa, media, alta
    this.estado = 'pendente'; // pendente, alocado, entregue
    this.timestampCriacao = Date.now();
    this.droneAlocado = null;
  }
}