import { Pedido } from '../../models/Pedido.js';

describe('Pedido', () => {
  test('deve criar pedido com dados válidos', () => {
    const pedido = new Pedido(1, { x: 3, y: 4 }, 2.5, 'alta');
    
    expect(pedido.id).toBe(1);
    expect(pedido.localizacao).toEqual({ x: 3, y: 4 });
    expect(pedido.peso).toBe(2.5);
    expect(pedido.prioridade).toBe('alta');
    expect(pedido.estado).toBe('pendente');
    expect(pedido.timestampCriacao).toBeDefined();
  });

  test('deve usar prioridade padrão se não fornecida', () => {
    const pedido = new Pedido(2, { x: 1, y: 1 }, 1.0);
    
    expect(pedido.prioridade).toBe('media');
  });
});