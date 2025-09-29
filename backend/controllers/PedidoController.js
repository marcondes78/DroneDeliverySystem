// controllers/PedidoController.js
import { DroneDeliverySystem } from '../services/DroneDeliverySystem.js';
import { Validators } from '../utils/validators.js';

export class PedidoController {
  constructor() {
    this.deliverySystem = new DroneDeliverySystem();
    
    // Inicializar alguns pedidos de exemplo para demonstração
    this.inicializarPedidosExemplo();
  }

  inicializarPedidosExemplo() {
    // Pedidos de exemplo para demonstração
    const pedidosExemplo = [
      { localizacao: { x: 3, y: 4 }, peso: 2.0, prioridade: 'alta' },
      { localizacao: { x: 5, y: 2 }, peso: 1.5, prioridade: 'media' },
      { localizacao: { x: 1, y: 3 }, peso: 0.8, prioridade: 'baixa' },
      { localizacao: { x: 4, y: 5 }, peso: 3.2, prioridade: 'alta' },
      { localizacao: { x: 6, y: 1 }, peso: 1.2, prioridade: 'media' }
    ];

    pedidosExemplo.forEach(pedido => {
      this.deliverySystem.criarPedido(
        pedido.localizacao,
        pedido.peso,
        pedido.prioridade
      );
    });

    console.log('✅ Pedidos de exemplo inicializados');
  }

  // POST /pedidos - Criar novo pedido
  criarPedido(req, res) {
    try {
      const { localizacao, peso, prioridade = 'media' } = req.body;
      
      console.log('📦 Recebendo novo pedido:', { localizacao, peso, prioridade });

      // Validar dados de entrada
      Validators.validarPedido({ localizacao, peso, prioridade });

      // Criar pedido no sistema
      const pedido = this.deliverySystem.criarPedido(
        localizacao, 
        peso, 
        prioridade
      );

      console.log(`✅ Pedido ${pedido.id} criado com sucesso`);

      // Tentar alocar entregas automaticamente
      const entregasAlocadas = this.deliverySystem.alocarEntregas();
      
      if (entregasAlocadas.length > 0) {
        console.log(`🚀 ${entregasAlocadas.length} entregas alocadas automaticamente`);
      }

      res.status(201).json({
        success: true,
        message: 'Pedido criado com sucesso',
        data: {
          pedido: {
            id: pedido.id,
            localizacao: pedido.localizacao,
            peso: pedido.peso,
            prioridade: pedido.prioridade,
            estado: pedido.estado,
            timestampCriacao: new Date(pedido.timestampCriacao).toISOString()
          },
          entregasAlocadas: entregasAlocadas.length,
          mensagem: entregasAlocadas.length > 0 
            ? `Pedido alocado em entrega com ${entregasAlocadas[0].pedidos.length} pacotes`
            : 'Aguardando alocação com outros pedidos'
        }
      });

    } catch (error) {
      console.error('❌ Erro ao criar pedido:', error.message);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /pedidos - Listar todos os pedidos
  listarPedidos(req, res) {
    try {
      const { estado, prioridade } = req.query;
      
      let pedidos = this.deliverySystem.pedidos;

      // Filtrar por estado se fornecido
      if (estado) {
        pedidos = pedidos.filter(pedido => 
          pedido.estado.toLowerCase() === estado.toLowerCase()
        );
      }

      // Filtrar por prioridade se fornecido
      if (prioridade) {
        pedidos = pedidos.filter(pedido => 
          pedido.prioridade.toLowerCase() === prioridade.toLowerCase()
        );
      }

      // Ordenar por timestamp de criação (mais recentes primeiro)
      pedidos.sort((a, b) => b.timestampCriacao - a.timestampCriacao);

      console.log(`📋 Listando ${pedidos.length} pedidos`);

      res.json({
        success: true,
        data: {
          total: pedidos.length,
          filtros: {
            estado: estado || 'todos',
            prioridade: prioridade || 'todas'
          },
          pedidos: pedidos.map(pedido => ({
            id: pedido.id,
            localizacao: pedido.localizacao,
            peso: pedido.peso,
            prioridade: pedido.prioridade,
            estado: pedido.estado,
            droneAlocado: pedido.droneAlocado?.id || null,
            timestampCriacao: new Date(pedido.timestampCriacao).toISOString(),
            tempoEspera: this.calcularTempoEspera(pedido.timestampCriacao),
            distanciaDaBase: this.calcularDistanciaDaBase(pedido.localizacao)
          }))
        }
      });

    } catch (error) {
      console.error('❌ Erro ao listar pedidos:', error.message);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /pedidos/fila - Obter fila de pedidos pendentes
  getFila(req, res) {
    try {
      const filaPedidos = this.deliverySystem.filaPedidos;
      
      console.log(`📊 Fila de pedidos: ${filaPedidos.length} pendentes`);

      res.json({
        success: true,
        data: {
          totalNaFila: filaPedidos.length,
          pedidos: filaPedidos.map((pedido, index) => ({
            id: pedido.id,
            localizacao: pedido.localizacao,
            peso: pedido.peso,
            prioridade: pedido.prioridade,
            tempoNaFila: this.calcularTempoEspera(pedido.timestampCriacao),
            posicaoNaFila: index + 1,
            distanciaDaBase: this.calcularDistanciaDaBase(pedido.localizacao),
            scorePrioridade: this.calcularScorePrioridade(pedido.prioridade)
          })).sort((a, b) => {
            // Ordenar por prioridade (alta primeiro) e tempo na fila
            if (a.scorePrioridade !== b.scorePrioridade) {
              return b.scorePrioridade - a.scorePrioridade;
            }
            return a.tempoNaFila - b.tempoNaFila;
          })
        }
      });

    } catch (error) {
      console.error('❌ Erro ao obter fila de pedidos:', error.message);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /pedidos/:id - Obter pedido específico
  getPedido(req, res) {
    try {
      const pedidoId = parseInt(req.params.id);
      const pedido = this.deliverySystem.pedidos.find(p => p.id === pedidoId);
      
      if (!pedido) {
        console.log(`❌ Pedido ${pedidoId} não encontrado`);
        return res.status(404).json({
          success: false,
          error: 'Pedido não encontrado'
        });
      }

      console.log(`📦 Obtendo detalhes do pedido ${pedidoId}`);

      res.json({
        success: true,
        data: {
          pedido: {
            id: pedido.id,
            localizacao: pedido.localizacao,
            peso: pedido.peso,
            prioridade: pedido.prioridade,
            estado: pedido.estado,
            droneAlocado: pedido.droneAlocado ? {
              id: pedido.droneAlocado.id,
              capacidade: pedido.droneAlocado.capacidadeKg,
              alcance: pedido.droneAlocado.alcanceKm,
              bateria: pedido.droneAlocado.bateria,
              estado: pedido.droneAlocado.estado
            } : null,
            timestampCriacao: new Date(pedido.timestampCriacao).toISOString(),
            tempoEspera: this.calcularTempoEspera(pedido.timestampCriacao),
            distanciaDaBase: this.calcularDistanciaDaBase(pedido.localizacao),
            podeSerCancelado: pedido.estado === 'pendente'
          }
        }
      });

    } catch (error) {
      console.error(`❌ Erro ao obter pedido ${req.params.id}:`, error.message);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // DELETE /pedidos/:id - Cancelar pedido
  cancelarPedido(req, res) {
    try {
      const pedidoId = parseInt(req.params.id);
      const pedidoIndex = this.deliverySystem.pedidos.findIndex(p => p.id === pedidoId);
      
      if (pedidoIndex === -1) {
        return res.status(404).json({
          success: false,
          error: 'Pedido não encontrado'
        });
      }

      const pedido = this.deliverySystem.pedidos[pedidoIndex];

      // Verificar se o pedido já está em entrega
      if (pedido.estado !== 'pendente') {
        return res.status(400).json({
          success: false,
          error: 'Não é possível cancelar um pedido que já está em entrega'
        });
      }

      // Remover da fila de pedidos
      this.deliverySystem.filaPedidos = this.deliverySystem.filaPedidos.filter(
        p => p.id !== pedidoId
      );

      // Remover da lista de pedidos
      this.deliverySystem.pedidos.splice(pedidoIndex, 1);

      console.log(`🗑️ Pedido ${pedidoId} cancelado com sucesso`);

      res.json({
        success: true,
        message: 'Pedido cancelado com sucesso',
        data: {
          pedidoCancelado: {
            id: pedido.id,
            localizacao: pedido.localizacao,
            peso: pedido.peso,
            prioridade: pedido.prioridade,
            tempoNaFila: this.calcularTempoEspera(pedido.timestampCriacao)
          }
        }
      });

    } catch (error) {
      console.error(`❌ Erro ao cancelar pedido ${req.params.id}:`, error.message);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // POST /pedidos/alocar - Forçar alocação de pedidos pendentes
  forcarAlocacao(req, res) {
    try {
      console.log('🚀 Forçando alocação de entregas...');
      
      const entregasAlocadas = this.deliverySystem.alocarEntregas();
      
      console.log(`✅ ${entregasAlocadas.length} entregas alocadas`);

      res.json({
        success: true,
        message: `Alocação forçada realizada - ${entregasAlocadas.length} entregas alocadas`,
        data: {
          entregasAlocadas: entregasAlocadas.map(entrega => ({
            id: entrega.id,
            drone: {
              id: entrega.drone.id,
              capacidade: entrega.drone.capacidadeKg,
              bateria: entrega.drone.bateria
            },
            pedidos: entrega.pedidos.map(p => ({
              id: p.id,
              peso: p.peso,
              prioridade: p.prioridade,
              localizacao: p.localizacao
            })),
            distanciaTotal: entrega.distanciaTotal.toFixed(2),
            tempoEstimado: this.formatarTempo(entrega.tempoEstimado),
            rota: entrega.rota
          }))
        }
      });

    } catch (error) {
      console.error('❌ Erro ao forçar alocação:', error.message);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /pedidos/estatisticas - Estatísticas dos pedidos
  getEstatisticas(req, res) {
    try {
      const pedidos = this.deliverySystem.pedidos;
      
      const estatisticas = {
        total: pedidos.length,
        porEstado: {
          pendente: pedidos.filter(p => p.estado === 'pendente').length,
          alocado: pedidos.filter(p => p.estado === 'alocado').length,
          entregue: pedidos.filter(p => p.estado === 'entregue').length
        },
        porPrioridade: {
          alta: pedidos.filter(p => p.prioridade === 'alta').length,
          media: pedidos.filter(p => p.prioridade === 'media').length,
          baixa: pedidos.filter(p => p.prioridade === 'baixa').length
        },
        pesoTotal: pedidos.reduce((total, p) => total + p.peso, 0),
        pesoMedio: pedidos.length > 0 ? 
          (pedidos.reduce((total, p) => total + p.peso, 0) / pedidos.length).toFixed(2) : 0,
        tempoMedioEspera: this.calcularTempoMedioEspera(pedidos),
        eficienciaAlocacao: this.calcularEficienciaAlocacao()
      };

      console.log('📊 Estatísticas de pedidos geradas');

      res.json({
        success: true,
        data: estatisticas
      });

    } catch (error) {
      console.error('❌ Erro ao gerar estatísticas:', error.message);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Métodos auxiliares
  calcularTempoEspera(timestampCriacao) {
    const agora = Date.now();
    const diferencaMs = agora - timestampCriacao;
    return Math.floor(diferencaMs / 1000); // segundos
  }

  calcularDistanciaDaBase(localizacao) {
    const base = { x: 0, y: 0 };
    const dx = localizacao.x - base.x;
    const dy = localizacao.y - base.y;
    return Math.sqrt(dx * dx + dy * dy).toFixed(2);
  }

  calcularScorePrioridade(prioridade) {
    const scores = { alta: 3, media: 2, baixa: 1 };
    return scores[prioridade] || 1;
  }

  calcularTempoMedioEspera(pedidos) {
    const pedidosEntregues = pedidos.filter(p => p.estado === 'entregue');
    if (pedidosEntregues.length === 0) return '0s';

    const tempoTotal = pedidosEntregues.reduce((total, pedido) => {
      // Simulação - em um sistema real teríamos timestamp de entrega
      return total + (600 + Math.random() * 600); // 10-20 minutos
    }, 0);

    const tempoMedioSegundos = tempoTotal / pedidosEntregues.length;
    return this.formatarTempo(tempoMedioSegundos * 1000); // Converter para ms
  }

  calcularEficienciaAlocacao() {
    const pedidosEntregues = this.deliverySystem.pedidos.filter(p => p.estado === 'entregue');
    const totalEntregas = this.deliverySystem.entregas.length;
    
    if (totalEntregas === 0) return '0%';
    
    const eficiencia = (pedidosEntregues.length / (totalEntregas * 3)) * 100; // Assumindo 3 pedidos por entrega em média
    return `${Math.min(100, eficiencia).toFixed(1)}%`;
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
}

export default PedidoController;