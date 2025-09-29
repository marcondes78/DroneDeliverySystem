// 🟨 utils/validators.js
export class Validators {
  static validarPedido(dados) {
    const { localizacao, peso, prioridade } = dados;
    
    if (!localizacao || typeof localizacao.x !== 'number' || typeof localizacao.y !== 'number') {
      throw new Error('Localização inválida');
    }
    
    if (typeof peso !== 'number' || peso <= 0) {
      throw new Error('Peso deve ser um número positivo');
    }
    
    if (prioridade && !['baixa', 'media', 'alta'].includes(prioridade)) {
      throw new Error('Prioridade deve ser: baixa, media ou alta');
    }
    
    return true;
  }

  static validarDrone(dados) {
    const { capacidadeKg, alcanceKm, velocidadeKmH } = dados;
    
    if (typeof capacidadeKg !== 'number' || capacidadeKg <= 0) {
      throw new Error('Capacidade deve ser um número positivo');
    }
    
    if (typeof alcanceKm !== 'number' || alcanceKm <= 0) {
      throw new Error('Alcance deve ser um número positivo');
    }
    
    return true;
  }
}