import { Entrega } from '../../models/Entrega.js';
import { Drone } from '../../models/Drone.js';
import { Pedido } from '../../models/Pedido.js';

describe('Entrega', () => {
  test('deve criar entrega com drone e pedidos', () => {
    const drone = new Drone(1, 5, 20);
    const pedidos = [
      new Pedido(1, { x: 3, y: 4 }, 2.0, 'alta'),
      new Pedido(2, { x: 5, y: 2 }, 1.5, 'media')
    ];
    
    const entrega = new Entrega(drone, pedidos);
    
    expect(entrega.id).toBeDefined();
    expect(entrega.drone).toBe(drone);
    expect(entrega.pedidos).toBe(pedidos);
    expect(entrega.estado).toBe('planejada');
    expect(entrega.rota).toEqual([]);
    expect(entrega.distanciaTotal).toBe(0);
  });
});