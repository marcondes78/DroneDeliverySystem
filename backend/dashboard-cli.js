// views/Dashboard.js
export class Dashboard {
  constructor(deliverySystem) {
    this.system = deliverySystem;
  }

  // Dashboard principal
  mostrarDashboard() {
    console.clear();
    console.log('=' .repeat(80));
    console.log('🚀 DASHBOARD - SISTEMA DE ENTREGA POR DRONES');
    console.log('=' .repeat(80));
    
    this.mostrarResumo();
    console.log('\n' + '-'.repeat(80));
    this.mostrarEstatisticasEntregas();
    console.log('\n' + '-'.repeat(80));
    this.mostrarStatusDrones();
    console.log('\n' + '-'.repeat(80));
    this.mostrarMapaASCII();
    console.log('\n' + '-'.repeat(80));
    this.mostrarFilaPedidos();
  }

  // Resumo do sistema
  mostrarResumo() {
    const dronesAtivos = this.system.drones.filter(d => d.estado !== 'idle').length;
    const pedidosPendentes = this.system.filaPedidos.length;
    const entregasConcluidas = this.system.entregas.filter(e => e.estado === 'concluida').length;

    console.log('\n📊 RESUMO DO SISTEMA:');
    console.log(`   • Drones ativos: ${dronesAtivos}/${this.system.drones.length}`);
    console.log(`   • Pedidos pendentes: ${pedidosPendentes}`);
    console.log(`   • Entregas concluídas: ${entregasConcluidas}`);
    console.log(`   • Total de pedidos: ${this.system.pedidos.length}`);
  }

  // Estatísticas de entregas
  mostrarEstatisticasEntregas() {
    const entregasConcluidas = this.system.entregas.filter(e => e.estado === 'concluida');
    const tempoMedio = this.calcularTempoMedioEntrega();
    const droneEficiente = this.encontrarDroneMaisEficiente();

    console.log('\n📈 ESTATÍSTICAS DE ENTREGAS:');
    console.log(`   • Entregas realizadas: ${entregasConcluidas.length}`);
    console.log(`   • Tempo médio por entrega: ${this.formatarTempo(tempoMedio)}`);
    console.log(`   • Drone mais eficiente: ${droneEficiente.nome}`);
    console.log(`     - Entregas: ${droneEficiente.entregas}`);
    console.log(`     - Distância total: ${droneEficiente.distancia.toFixed(2)}km`);
    console.log(`     - Eficiência: ${droneEficiente.eficiencia.toFixed(2)} entregas/km`);
  }

  // Status dos drones
  mostrarStatusDrones() {
    console.log('\n🚁 STATUS DOS DRONES:');
    
    this.system.drones.forEach(drone => {
      const estadoEmoji = this.getEmojiEstado(drone.estado);
      const bateriaBar = this.criarBarraBateria(drone.bateria);
      
      console.log(`   ${estadoEmoji} Drone ${drone.id}:`);
      console.log(`     Estado: ${drone.estado.padEnd(12)} Bateria: ${bateriaBar}`);
      console.log(`     Local: (${drone.localizacaoAtual.x}, ${drone.localizacaoAtual.y})`);
      console.log(`     Carga: ${drone.cargaAtual.length} pacotes`);
    });
  }

  // Mapa ASCII das entregas
  mostrarMapaASCII() {
    console.log('\n🗺️  MAPA DE ENTREGAS:');
    
    const tamanhoMapa = 10;
    const mapa = this.criarMapaASCII(tamanhoMapa);
    
    // Legenda
    console.log('   Legenda: 🚁 Drone | 📦 Entrega | 🏠 Base | ⚠️  Obstáculo');
    console.log('');
    
    // Imprimir mapa
    for (let y = tamanhoMapa - 1; y >= 0; y--) {
      let linha = '   ';
      for (let x = 0; x < tamanhoMapa; x++) {
        linha += mapa[x][y] + ' ';
      }
      console.log(linha);
    }
    
    // Coordenadas
    let coordenadasX = '    ';
    for (let x = 0; x < tamanhoMapa; x++) {
      coordenadasX += x + ' ';
    }
    console.log(coordenadasX);
  }

  // Fila de pedidos
  mostrarFilaPedidos() {
    console.log('\n📋 FILA DE PEDIDOS:');
    
    if (this.system.filaPedidos.length === 0) {
      console.log('   Nenhum pedido na fila');
      return;
    }

    this.system.filaPedidos.slice(0, 5).forEach((pedido, index) => {
      const prioridadeEmoji = this.getEmojiPrioridade(pedido.prioridade);
      const distancia = this.system.calcularDistancia(this.system.base, pedido.localizacao);
      
      console.log(`   ${index + 1}. ${prioridadeEmoji} Pedido ${pedido.id}:`);
      console.log(`      Peso: ${pedido.peso}kg | Local: (${pedido.localizacao.x}, ${pedido.localizacao.y})`);
      console.log(`      Distância: ${distancia.toFixed(2)}km | Espera: ${this.formatarTempo(Date.now() - pedido.timestampCriacao)}`);
    });

    if (this.system.filaPedidos.length > 5) {
      console.log(`   ... e mais ${this.system.filaPedidos.length - 5} pedidos`);
    }
  }

  // Métodos auxiliares
  calcularTempoMedioEntrega() {
    const entregasConcluidas = this.system.entregas.filter(e => e.estado === 'concluida');
    
    if (entregasConcluidas.length === 0) return 0;

    const tempoTotal = entregasConcluidas.reduce((total, entrega) => {
      return total + (entrega.timestampFim - entrega.timestampInicio);
    }, 0);

    return tempoTotal / entregasConcluidas.length;
  }

  encontrarDroneMaisEficiente() {
    const statsDrones = this.system.drones.map(drone => {
      const entregasDrone = this.system.entregas.filter(e => 
        e.drone.id === drone.id && e.estado === 'concluida'
      );
      
      const distanciaTotal = entregasDrone.reduce((total, e) => total + e.distanciaTotal, 0);
      const eficiencia = entregasDrone.length > 0 ? entregasDrone.length / (distanciaTotal || 1) : 0;

      return {
        id: drone.id,
        nome: `Drone ${drone.id}`,
        entregas: entregasDrone.length,
        distancia: distanciaTotal,
        eficiencia: eficiencia
      };
    });

    return statsDrones.sort((a, b) => b.eficiencia - a.eficiencia)[0] || 
           { nome: 'Nenhum', entregas: 0, distancia: 0, eficiencia: 0 };
  }

  criarMapaASCII(tamanho) {
    // Inicializar mapa vazio
    const mapa = Array(tamanho).fill().map(() => 
      Array(tamanho).fill('・')
    );

    // Marcar base (0,0)
    mapa[0][0] = '🏠';

    // Marcar drones
    this.system.drones.forEach(drone => {
      const x = Math.min(Math.max(Math.round(drone.localizacaoAtual.x), 0), tamanho - 1);
      const y = Math.min(Math.max(Math.round(drone.localizacaoAtual.y), 0), tamanho - 1);
      mapa[x][y] = '🚁';
    });

    // Marcar pedidos pendentes
    this.system.filaPedidos.forEach(pedido => {
      const x = Math.min(Math.max(Math.round(pedido.localizacao.x), 0), tamanho - 1);
      const y = Math.min(Math.max(Math.round(pedido.localizacao.y), 0), tamanho - 1);
      if (mapa[x][y] === '・') {
        mapa[x][y] = '📦';
      }
    });

    // Marcar obstáculos
    this.system.obstaculos.forEach(obstaculo => {
      const x = Math.min(Math.max(Math.round(obstaculo.posicao.x), 0), tamanho - 1);
      const y = Math.min(Math.max(Math.round(obstaculo.posicao.y), 0), tamanho - 1);
      mapa[x][y] = '⚠️ ';
    });

    return mapa;
  }

  criarBarraBateria(porcentagem) {
    const barras = 10;
    const barrasPreenchidas = Math.round((porcentagem / 100) * barras);
    const barrasVazias = barras - barrasPreenchidas;
    
    const barra = '█'.repeat(barrasPreenchidas) + '░'.repeat(barrasVazias);
    let cor = '🟢'; // Verde
    
    if (porcentagem <= 20) cor = '🔴'; // Vermelho
    else if (porcentagem <= 50) cor = '🟡'; // Amarelo
    
    return `${cor} ${barra} ${porcentagem}%`;
  }

  formatarTempo(ms) {
    const segundos = Math.floor(ms / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);

    if (horas > 0) {
      return `${horas}h ${minutos % 60}m`;
    } else if (minutos > 0) {
      return `${minutos}m ${segundos % 60}s`;
    } else {
      return `${segundos}s`;
    }
  }

  getEmojiEstado(estado) {
    const emojis = {
      'idle': '💤',
      'carregando': '📦',
      'em_voo': '🚀',
      'entregando': '🎯',
      'retornando': '↩️'
    };
    return emojis[estado] || '❓';
  }

  getEmojiPrioridade(prioridade) {
    const emojis = {
      'alta': '🔴',
      'media': '🟡',
      'baixa': '🟢'
    };
    return emojis[prioridade] || '⚪';
  }
}