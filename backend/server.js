// backend/server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos do frontend (agora em ../frontend/public)
app.use(express.static(path.join(__dirname, '../frontend/public')));

// ========== DADOS SIMULADOS ==========
let pedidos = [
  { 
    id: 1, 
    localizacao: { x: 3, y: 4 }, 
    peso: 2.0, 
    prioridade: 'alta', 
    estado: 'pendente',
    timestampCriacao: new Date().toISOString()
  },
  { 
    id: 2, 
    localizacao: { x: 5, y: 2 }, 
    peso: 1.5, 
    prioridade: 'media', 
    estado: 'pendente',
    timestampCriacao: new Date().toISOString()
  }
];

let drones = [
  { 
    id: 1, 
    estado: 'em_voo', 
    bateria: 75, 
    localizacao: { x: 3, y: 4 },
    capacidadeKg: 5,
    alcanceKm: 20
  },
  { 
    id: 2, 
    estado: 'idle', 
    bateria: 100, 
    localizacao: { x: 0, y: 0 },
    capacidadeKg: 3,
    alcanceKm: 15
  }
];

let entregas = [];
let obstaculos = [
  { posicao: { x: 2, y: 2 }, raio: 1 },
  { posicao: { x: 4, y: 1 }, raio: 0.5 }
];

// ========== ROTAS DA API ==========

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'online', 
    timestamp: new Date().toISOString(),
    message: 'Sistema de Entrega por Drones funcionando!'
  });
});

// GET /api/drones/status
app.get('/api/drones/status', (req, res) => {
  res.json({
    success: true,
    drones: drones
  });
});

// GET /api/pedidos
app.get('/api/pedidos', (req, res) => {
  const { estado, prioridade } = req.query;
  
  let pedidosFiltrados = [...pedidos];
  
  if (estado) {
    pedidosFiltrados = pedidosFiltrados.filter(p => p.estado === estado);
  }
  
  if (prioridade) {
    pedidosFiltrados = pedidosFiltrados.filter(p => p.prioridade === prioridade);
  }
  
  res.json({
    success: true,
    data: {
      total: pedidosFiltrados.length,
      pedidos: pedidosFiltrados
    }
  });
});

// POST /api/pedidos
app.post('/api/pedidos', (req, res) => {
  try {
    const { localizacao, peso, prioridade = 'media' } = req.body;
    
    // Validações
    if (!localizacao || typeof localizacao.x !== 'number' || typeof localizacao.y !== 'number') {
      return res.status(400).json({ success: false, error: 'Localização inválida' });
    }
    
    if (typeof peso !== 'number' || peso <= 0) {
      return res.status(400).json({ success: false, error: 'Peso deve ser um número positivo' });
    }
    
    // Criar novo pedido
    const novoPedido = {
      id: pedidos.length + 1,
      localizacao,
      peso,
      prioridade,
      estado: 'pendente',
      timestampCriacao: new Date().toISOString()
    };
    
    pedidos.push(novoPedido);
    
    console.log(`✅ Pedido ${novoPedido.id} criado`);
    
    res.status(201).json({
      success: true,
      message: 'Pedido criado com sucesso',
      data: { pedido: novoPedido }
    });
    
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/pedidos/fila
app.get('/api/pedidos/fila', (req, res) => {
  const pedidosPendentes = pedidos.filter(p => p.estado === 'pendente');
  
  res.json({
    success: true,
    data: {
      totalNaFila: pedidosPendentes.length,
      pedidos: pedidosPendentes.map((pedido, index) => ({
        ...pedido,
        tempoNaFila: Math.floor((Date.now() - new Date(pedido.timestampCriacao).getTime()) / 1000),
        posicaoNaFila: index + 1
      }))
    }
  });
});

// GET /api/entregas
app.get('/api/entregas', (req, res) => {
  res.json({
    success: true,
    entregas: entregas
  });
});

// GET /api/rotas
app.get('/api/rotas', (req, res) => {
  res.json({
    success: true,
    rotas: entregas.map(entrega => ({
      id: entrega.id,
      drone: entrega.drone.id,
      pedidos: entrega.pedidos.map(p => p.id),
      rota: entrega.rota,
      estado: entrega.estado,
      distanciaTotal: entrega.distanciaTotal
    }))
  });
});

// POST /api/entregas/alocar
app.post('/api/entregas/alocar', (req, res) => {
  try {
    const pedidosPendentes = pedidos.filter(p => p.estado === 'pendente');
    
    if (pedidosPendentes.length === 0) {
      return res.json({
        success: true,
        message: 'Nenhum pedido pendente para alocar',
        entregasAlocadas: []
      });
    }
    
    const droneDisponivel = drones.find(d => d.estado === 'idle');
    
    if (!droneDisponivel) {
      return res.json({
        success: true,
        message: 'Nenhum drone disponível',
        entregasAlocadas: []
      });
    }
    
    // Alocar pedidos (simulação simples)
    const pedidosParaAlocar = pedidosPendentes.slice(0, 2);
    const novaEntrega = {
      id: 'ent' + (entregas.length + 1),
      drone: droneDisponivel,
      pedidos: pedidosParaAlocar,
      rota: [
        { x: 0, y: 0 },
        ...pedidosParaAlocar.map(p => p.localizacao),
        { x: 0, y: 0 }
      ],
      distanciaTotal: calcularDistanciaRota([
        { x: 0, y: 0 },
        ...pedidosParaAlocar.map(p => p.localizacao),
        { x: 0, y: 0 }
      ]),
      estado: 'em_andamento',
      timestampInicio: new Date().toISOString()
    };
    
    entregas.push(novaEntrega);
    droneDisponivel.estado = 'em_voo';
    pedidosParaAlocar.forEach(p => p.estado = 'alocado');
    
    res.json({
      success: true,
      message: `Entrega alocada com ${pedidosParaAlocar.length} pedidos`,
      data: { entrega: novaEntrega }
    });
    
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Funções auxiliares
function calcularDistancia(pontoA, pontoB) {
  const dx = pontoA.x - pontoB.x;
  const dy = pontoA.y - pontoB.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function calcularDistanciaRota(rota) {
  let distancia = 0;
  for (let i = 1; i < rota.length; i++) {
    distancia += calcularDistancia(rota[i-1], rota[i]);
  }
  return parseFloat(distancia.toFixed(2));
}

// Rota principal - servir o frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

// Iniciar servidor
if (import.meta.url === `file://${process.argv[1]}`) {
  app.listen(port, () => {
    console.log('=' .repeat(50));
    console.log('🚀 SISTEMA DE ENTREGA POR DRONES');
    console.log('=' .repeat(50));
    console.log(`📊 Frontend: http://localhost:${port}`);
    console.log(`🔗 API: http://localhost:${port}/api`);
    console.log('=' .repeat(50));
  });
}
export { app };
