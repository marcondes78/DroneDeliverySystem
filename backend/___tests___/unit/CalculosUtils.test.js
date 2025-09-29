import { CalculosUtils } from '../../utils/calculos.js';

describe('CalculosUtils', () => {
  describe('Cálculo de Distância', () => {
    test('deve calcular distância entre dois pontos', () => {
      const pontoA = { x: 0, y: 0 };
      const pontoB = { x: 3, y: 4 };
      
      const distancia = CalculosUtils.calcularDistancia(pontoA, pontoB);
      
      expect(distancia).toBe(5); // 3-4-5 triangle
    });

    test('deve calcular distância zero para pontos iguais', () => {
      const pontoA = { x: 5, y: 5 };
      
      const distancia = CalculosUtils.calcularDistancia(pontoA, pontoA);
      
      expect(distancia).toBe(0);
    });
  });

  describe('Cálculo de Rota', () => {
    test('deve calcular distância total da rota', () => {
      const rota = [
        { x: 0, y: 0 },
        { x: 3, y: 0 },
        { x: 3, y: 4 }
      ];
      
      const distancia = CalculosUtils.calcularDistanciaRota(rota);
      
      expect(distancia).toBe(7); // 3 + 4
    });
  });

  describe('Cálculo de Tempo', () => {
    test('deve calcular tempo de entrega corretamente', () => {
      const distancia = 20; // km
      const velocidade = 40; // km/h
      
      const tempo = CalculosUtils.calcularTempoEntrega(distancia, velocidade);
      
      // 20km / 40km/h = 0.5h = 1800000ms
      expect(tempo).toBe(1800000);
    });
  });
});