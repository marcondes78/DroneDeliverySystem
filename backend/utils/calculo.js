// 🟨 utils/calculos.js
export class CalculosUtils {
  static calcularDistancia(pontoA, pontoB) {
    const dx = pontoA.x - pontoB.x;
    const dy = pontoA.y - pontoB.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  static calcularDistanciaRota(rota) {
    let distancia = 0;
    for (let i = 1; i < rota.length; i++) {
      distancia += this.calcularDistancia(rota[i-1], rota[i]);
    }
    return distancia;
  }

  static calcularTempoEntrega(distanciaKm, velocidadeKmH) {
    return (distanciaKm / velocidadeKmH) * 3600000; // ms
  }

  static calcularConsumoBateria(distanciaKm, consumoPorKm = 5) {
    return distanciaKm * consumoPorKm;
  }
}