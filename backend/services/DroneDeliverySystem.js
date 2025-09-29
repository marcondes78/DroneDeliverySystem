// services/DroneDeliverySystem.js
import { Drone } from '../models/Drone.js';
import { Pedido } from '../models/Pedido.js';
import { Entrega } from '../models/Entrega.js';

export class DroneDeliverySystem {
  constructor() {
    this.drones = [];
    this.pedidos = [];
    this.entregas = [];
    this.filaPedidos = [];
    this.obstaculos = [];
    this.base = { x: 0, y: 0 };
  }

  // Adicionar drone ao sistema
  adicionarDrone(capacidadeKg, alcanceKm, velocidadeKmH = 40) {
    const drone = new Drone(
      this.drones.length + 1,
      capacidadeKg,
      alcanceKm,
      velocidadeKmH
    );
    this.drones.push(drone);
    return drone;
  }

  // Calcular distância entre dois pontos
  calcularDistancia(pontoA, pontoB) {
    const dx = pontoA.x - pontoB.x;
    const dy = pontoA.y - pontoB.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Verificar se rota passa por obstáculos
  verificarObstaculos(rota) {
    for (const obstaculo of this.obstaculos) {
      for (let i = 1; i < rota.length; i++) {
        const segmento = { inicio: rota[i-1], fim: rota[i] };
        if (this.intersectaObstaculo(segmento, obstaculo)) {
          return true;
        }
      }
    }
    return false;
  }

  intersectaObstaculo(segmento, obstaculo) {
    // Implementação simplificada de detecção de colisão
    // Em um sistema real, usaríamos uma biblioteca de geometria
    const distancia = this.calcularDistancia(segmento.inicio, obstaculo.posicao);
    return distancia < obstaculo.raio;
  }

  // Adicionar obstáculo
  adicionarObstaculo(posicao, raio) {
    this.obstaculos.push({ posicao, raio });
  }

  // Criar pedido
  criarPedido(localizacao, peso, prioridade = 'media') {
    const pedido = new Pedido(
      this.pedidos.length + 1,
      localizacao,
      peso,
      prioridade
    );
    this.pedidos.push(pedido);
    this.filaPedidos.push(pedido);
    this.ordenarFilaPedidos();
    return pedido;
  }

  // Ordenar fila por prioridade e tempo
  ordenarFilaPedidos() {
    const prioridades = { alta: 3, media: 2, baixa: 1 };
    
    this.filaPedidos.sort((a, b) => {
      if (prioridades[a.prioridade] !== prioridades[b.prioridade]) {
        return prioridades[b.prioridade] - prioridades[a.prioridade];
      }
      return a.timestampCriacao - b.timestampCriacao;
    });
  }

  // Alocar entregas otimizadas
  alocarEntregas() {
    const dronesDisponiveis = this.drones.filter(d => d.estado === 'idle');
    const entregasAlocadas = [];

    for (const drone of dronesDisponiveis) {
      const combinacao = this.encontrarMelhorCombinacao(drone);
      
      if (combinacao.length > 0) {
        const entrega = new Entrega(drone, combinacao);
        this.executarEntrega(entrega);
        entregasAlocadas.push(entrega);
        
        // Remover pedidos alocados da fila
        this.filaPedidos = this.filaPedidos.filter(
          pedido => !combinacao.includes(pedido)
        );
      }
    }

    return entregasAlocadas;
  }

  // Encontrar melhor combinação de pacotes para um drone
  encontrarMelhorCombinacao(drone) {
    const pedidosViaveis = this.filaPedidos.filter(
      pedido => pedido.peso <= drone.capacidadeKg
    );

    let melhorCombinacao = [];
    let melhorScore = -1;

    // Algoritmo de força bruta simplificado para combinações
    for (let i = 0; i < pedidosViaveis.length; i++) {
      const combinacao = [pedidosViaveis[i]];
      let pesoTotal = pedidosViaveis[i].peso;
      
      for (let j = i + 1; j < pedidosViaveis.length; j++) {
        if (pesoTotal + pedidosViaveis[j].peso <= drone.capacidadeKg) {
          combinacao.push(pedidosViaveis[j]);
          pesoTotal += pedidosViaveis[j].peso;
        }
      }

      const score = this.calcularScoreCombinacao(combinacao, drone);
      if (score > melhorScore) {
        melhorScore = score;
        melhorCombinacao = [...combinacao];
      }
    }

    return melhorCombinacao;
  }

  // Calcular score da combinação (otimização inteligente)
  calcularScoreCombinacao(combinacao, drone) {
    const prioridades = { alta: 3, media: 2, baixa: 1 };
    
    let scorePrioridade = 0;
    let scorePeso = 0;
    let scoreDistancia = 0;

    for (const pedido of combinacao) {
      scorePrioridade += prioridades[pedido.prioridade];
      scorePeso += pedido.peso / drone.capacidadeKg;
      
      const distancia = this.calcularDistancia(this.base, pedido.localizacao);
      scoreDistancia += 1 / (distancia + 1); // Penalizar distâncias longas
    }

    return scorePrioridade * 0.5 + scorePeso * 0.3 + scoreDistancia * 0.2;
  }

  // Executar entrega
  async executarEntrega(entrega) {
    const drone = entrega.drone;
    
    // Estado: Carregando
    drone.estado = 'carregando';
    drone.timestampEstado = Date.now();
    
    // Simular tempo de carregamento
    await this.delay(2000);

    // Calcular rota otimizada
    entrega.rota = this.calcularRotaOtimizada(entrega.pedidos);
    entrega.distanciaTotal = this.calcularDistanciaRota(entrega.rota);
    entrega.tempoEstimado = (entrega.distanciaTotal / drone.velocidadeKmH) * 3600000; // ms

    // Estado: Em voo
    drone.estado = 'em_voo';
    drone.timestampEstado = Date.now();
    entrega.estado = 'em_andamento';
    entrega.timestampInicio = Date.now();

    // Simular voo
    await this.simularVoo(entrega);

    // Estado: Entregando
    drone.estado = 'entregando';
    drone.timestampEstado = Date.now();
    
    // Simular tempo de entrega
    await this.delay(1000 * entrega.pedidos.length);

    // Estado: Retornando
    drone.estado = 'retornando';
    drone.timestampEstado = Date.now();
    
    // Simular retorno à base
    await this.simularRetorno(drone, entrega);

    // Estado: Idle
    drone.estado = 'idle';
    drone.timestampEstado = Date.now();
    entrega.estado = 'concluida';
    entrega.timestampFim = Date.now();

    // Atualizar pedidos
    entrega.pedidos.forEach(pedido => {
      pedido.estado = 'entregue';
    });
  }

  // Calcular rota otimizada (TSP simplificado)
  calcularRotaOtimizada(pedidos) {
    const pontos = [this.base, ...pedidos.map(p => p.localizacao), this.base];
    
    // Algoritmo do vizinho mais próximo (simplificado)
    const rota = [pontos[0]];
    const naoVisitados = [...pontos.slice(1)];
    
    while (naoVisitados.length > 0) {
      const ultimoPonto = rota[rota.length - 1];
      let melhorIndice = 0;
      let menorDistancia = Infinity;
      
      for (let i = 0; i < naoVisitados.length; i++) {
        const distancia = this.calcularDistancia(ultimoPonto, naoVisitados[i]);
        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          melhorIndice = i;
        }
      }
      
      rota.push(naoVisitados[melhorIndice]);
      naoVisitados.splice(melhorIndice, 1);
    }
    
    return rota;
  }

  calcularDistanciaRota(rota) {
    let distancia = 0;
    for (let i = 1; i < rota.length; i++) {
      distancia += this.calcularDistancia(rota[i-1], rota[i]);
    }
    return distancia;
  }

  // Simular consumo de bateria durante voo
  async simularVoo(entrega) {
    const drone = entrega.drone;
    const tempoVoo = entrega.tempoEstimado;
    const consumoPorKm = 5; // 5% por km
    
    const consumoTotal = entrega.distanciaTotal * consumoPorKm;
    const intervalo = tempoVoo / consumoTotal;
    
    for (let i = 0; i < consumoTotal; i++) {
      await this.delay(intervalo);
      drone.bateria = Math.max(0, drone.bateria - 1);
    }
  }

  async simularRetorno(drone, entrega) {
    const distanciaRetorno = this.calcularDistancia(
      entrega.pedidos[entrega.pedidos.length - 1].localizacao,
      this.base
    );
    const tempoRetorno = (distanciaRetorno / drone.velocidadeKmH) * 3600000;
    
    await this.delay(tempoRetorno);
    drone.localizacaoAtual = this.base;
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Métodos de consulta
  getStatusDrones() {
    return this.drones.map(drone => ({
      id: drone.id,
      estado: drone.estado,
      bateria: drone.bateria,
      localizacao: drone.localizacaoAtual,
      cargaAtual: drone.cargaAtual.length,
      timestampEstado: drone.timestampEstado
    }));
  }

  getEntregas() {
    return this.entregas;
  }

  getRotaEntrega(entregaId) {
    const entrega = this.entregas.find(e => e.id === entregaId);
    return entrega ? entrega.rota : null;
  }
}