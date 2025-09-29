import request from 'supertest';

// Importe o app diretamente do server
const { app } = await import('../../server.js');

describe('API Integration Tests', () => {
  let server;

  beforeAll((done) => {
    // Use porta 0 para porta automática
    server = app.listen(0, done);
  });

  afterAll((done) => {
    server.close(done);
  });

  describe('GET /api/health', () => {
    test('deve retornar status online', async () => {
      const response = await request(server).get('/api/health');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('online');
    });
  });

  describe('POST /api/pedidos', () => {
    test('deve criar pedido com dados válidos', async () => {
      const pedidoData = {
        localizacao: { x: 3, y: 4 },
        peso: 2.5,
        prioridade: 'alta'
      };

      const response = await request(server)
        .post('/api/pedidos')
        .send(pedidoData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.pedido.id).toBeDefined();
    });

    test('deve rejeitar pedido com peso inválido', async () => {
      const pedidoInvalido = {
        localizacao: { x: 3, y: 4 },
        peso: -1,
        prioridade: 'alta'
      };

      const response = await request(server)
        .post('/api/pedidos')
        .send(pedidoInvalido);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/drones/status', () => {
    test('deve retornar status dos drones', async () => {
      const response = await request(server).get('/api/drones/status');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.drones)).toBe(true);
    });
  });
});