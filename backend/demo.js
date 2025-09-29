// 🟨 demo.js
import { DroneDeliverySystem } from './services/DroneDeliverySystem.js';

function demonstrarSistema() {
  console.log('🚀 INICIANDO DEMONSTRAÇÃO DO SISTEMA DE DRONES\n');
  
  const sistema = new DroneDeliverySystem();
  
  // Adicionar drones
  console.log('1. 📦 CONFIGURANDO DRONES:');
  sistema.adicionarDrone(5, 20, 40);
  sistema.adicionarDrone(3, 15, 35);
  console.log('   Drones adicionados ao sistema\n');

  // Adicionar obstáculos
  console.log('2. 🚧 CONFIGURANDO OBSTÁCULOS:');
  sistema.adicionarObstaculo({ x: 2, y: 2 }, 1);
  sistema.adicionarObstaculo({ x: 4, y: 1 }, 0.5);
  console.log('   Obstáculos configurados\n');

  // Criar pedidos
  console.log('3. 📋 CRIANDO PEDIDOS:');
  const pedidos = [
    { localizacao: { x: 3, y: 4 }, peso: 2, prioridade: 'alta' },
    { localizacao: { x: 5, y: 2 }, peso: 1, prioridade: 'media' },
    { localizacao: { x: 1, y: 3 }, peso: 0.5, prioridade: 'baixa' },
    { localizacao: { x: 4, y: 5 }, peso: 1.5, prioridade: 'alta' }
  ];

  pedidos.forEach((pedido, index) => {
    sistema.criarPedido(pedido.localizacao, pedido.peso, pedido.prioridade);
    console.log(`   Pedido ${index + 1}: ${pedido.peso}kg para (${pedido.localizacao.x}, ${pedido.localizacao.y}) - ${pedido.prioridade}`);
  });

  console.log('\n4. 🎯 ALOCANDO ENTREGAS:');
  const entregas = sistema.alocarEntregas();
  console.log(`   ${entregas.length} entregas alocadas\n`);

  console.log('5. 📊 STATUS DO SISTEMA:');
  const status = sistema.getStatusDrones();
  status.forEach(drone => {
    console.log(`   Drone ${drone.id}: ${drone.estado} | Bateria: ${drone.bateria}% | Local: (${drone.localizacao.x}, ${drone.localizacao.y})`);
  });

  console.log('\n✨ DEMONSTRAÇÃO CONCLUÍDA!');
}

demonstrarSistema();