import { Drone } from '../../models/Drone.js';

describe('Drone', () => {
  test('deve criar drone com capacidade e alcance', () => {
    const drone = new Drone(1, 5, 20, 40);
    
    expect(drone.id).toBe(1);
    expect(drone.capacidadeKg).toBe(5);
    expect(drone.alcanceKm).toBe(20);
    expect(drone.velocidadeKmH).toBe(40);
    expect(drone.bateria).toBe(100);
    expect(drone.estado).toBe('idle');
    expect(drone.localizacaoAtual).toEqual({ x: 0, y: 0 });
  });

  test('deve usar velocidade padrão se não fornecida', () => {
    const drone = new Drone(2, 3, 15);
    
    expect(drone.velocidadeKmH).toBe(40); // valor padrão
  });
});