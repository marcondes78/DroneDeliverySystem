// frontend/src/dashboard.js
class DashboardManager {
    constructor(app) {
        this.app = app;
        this.mapa = null;
        this.ctx = null;
        this.initMapa();
    }

    initMapa() {
        const canvas = document.getElementById('mapa');
        this.ctx = canvas.getContext('2d');
        this.mapa = {
            width: canvas.width,
            height: canvas.height,
            scale: 30, // pixels por unidade de coordenada
            offset: 50 // offset para margens
        };
    }

    async loadDashboard() {
        try {
            // Carregar dados em paralelo
            const [pedidosData, dronesData, entregasData] = await Promise.all([
                this.app.fetchAPI('/pedidos'),
                this.app.fetchAPI('/drones/status'),
                this.app.fetchAPI('/entregas')
            ]);

            this.updateStats(pedidosData, dronesData, entregasData);
            this.updateDronesStatus(dronesData);
            this.updateFilaPedidos(pedidosData);
            this.drawMap(pedidosData, dronesData, entregasData);
            
        } catch (error) {
            console.error('Erro ao carregar dashboard:', error);
        }
    }

    updateStats(pedidosData, dronesData, entregasData) {
        const totalPedidos = pedidosData.data?.total || 0;
        const dronesAtivos = dronesData.drones?.filter(d => d.estado !== 'idle').length || 0;
        const entregasConcluidas = entregasData.entregas?.filter(e => e.estado === 'concluida').length || 0;
        
        // Calcular tempo médio (simulado para demonstração)
        const tempoMedio = '15m 30s';

        document.getElementById('total-pedidos').textContent = totalPedidos;
        document.getElementById('drones-ativos').textContent = dronesAtivos;
        document.getElementById('entregas-concluidas').textContent = entregasConcluidas;
        document.getElementById('tempo-medio').textContent = tempoMedio;
    }

    updateDronesStatus(dronesData) {
        const container = document.getElementById('drones-status');
        
        if (!dronesData.drones || dronesData.drones.length === 0) {
            container.innerHTML = '<div class="drone-item">Nenhum drone disponível</div>';
            return;
        }

        container.innerHTML = dronesData.drones.map(drone => `
            <div class="drone-item ${drone.estado}">
                <div class="drone-header">
                    <strong>Drone ${drone.id}</strong>
                    <span class="drone-status">${this.getEstadoDisplay(drone.estado)}</span>
                </div>
                <div class="drone-info">
                    <span>Bateria: ${drone.bateria}%</span>
                    <span>Local: (${drone.localizacao.x}, ${drone.localizacao.y})</span>
                </div>
                <div class="drone-bateria">
                    <div class="bateria-bar">
                        <div class="bateria-level" style="width: ${drone.bateria}%"></div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateFilaPedidos(pedidosData) {
        const container = document.getElementById('fila-pedidos');
        const pedidosPendentes = pedidosData.data?.pedidos?.filter(p => p.estado === 'pendente') || [];

        if (pedidosPendentes.length === 0) {
            container.innerHTML = '<div class="pedido-fila-item">Nenhum pedido na fila</div>';
            return;
        }

        container.innerHTML = pedidosPendentes.slice(0, 5).map(pedido => `
            <div class="pedido-fila-item">
                <div class="pedido-header">
                    <strong>Pedido ${pedido.id}</strong>
                    <span class="prioridade ${pedido.prioridade}">${pedido.prioridade}</span>
                </div>
                <div class="pedido-info">
                    <span>Peso: ${pedido.peso}kg</span>
                    <span>Local: (${pedido.localizacao.x}, ${pedido.localizacao.y})</span>
                </div>
            </div>
        `).join('');
    }

    drawMap(pedidosData, dronesData, entregasData) {
        // Limpar canvas
        this.ctx.clearRect(0, 0, this.mapa.width, this.mapa.height);
        
        // Desenhar grade
        this.drawGrid();
        
        // Desenhar base
        this.drawBase();
        
        // Desenhar pedidos
        const pedidos = pedidosData.data?.pedidos || [];
        pedidos.forEach(pedido => {
            if (pedido.estado === 'pendente') {
                this.drawPedido(pedido);
            }
        });
        
        // Desenhar drones
        const drones = dronesData.drones || [];
        drones.forEach(drone => {
            this.drawDrone(drone);
        });
        
        // Desenhar rotas ativas
        const entregas = entregasData.entregas || [];
        entregas.forEach(entrega => {
            if (entrega.estado === 'em_andamento') {
                this.drawRota(entrega);
            }
        });
    }

    drawGrid() {
        this.ctx.strokeStyle = '#e2e8f0';
        this.ctx.lineWidth = 1;
        
        // Linhas verticais
        for (let x = 0; x <= 20; x++) {
            const pixelX = x * this.mapa.scale + this.mapa.offset;
            this.ctx.beginPath();
            this.ctx.moveTo(pixelX, this.mapa.offset);
            this.ctx.lineTo(pixelX, this.mapa.height - this.mapa.offset);
            this.ctx.stroke();
        }
        
        // Linhas horizontais
        for (let y = 0; y <= 20; y++) {
            const pixelY = y * this.mapa.scale + this.mapa.offset;
            this.ctx.beginPath();
            this.ctx.moveTo(this.mapa.offset, pixelY);
            this.ctx.lineTo(this.mapa.width - this.mapa.offset, pixelY);
            this.ctx.stroke();
        }
    }

    drawBase() {
        const x = this.mapa.offset;
        const y = this.mapa.offset;
        
        this.ctx.fillStyle = '#ef4444';
        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, 2 * Math.PI);
        this.ctx.fill();
        
        this.ctx.fillStyle = 'white';
        this.ctx.font = '10px Arial';
        this.ctx.fillText('Base', x - 12, y - 10);
    }

    drawPedido(pedido) {
        const x = pedido.localizacao.x * this.mapa.scale + this.mapa.offset;
        const y = pedido.localizacao.y * this.mapa.scale + this.mapa.offset;
        
        this.ctx.fillStyle = '#10b981';
        this.ctx.beginPath();
        this.ctx.arc(x, y, 6, 0, 2 * Math.PI);
        this.ctx.fill();
        
        this.ctx.fillStyle = 'white';
        this.ctx.font = '10px Arial';
        this.ctx.fillText(`P${pedido.id}`, x - 8, y - 8);
    }

    drawDrone(drone) {
        const x = drone.localizacao.x * this.mapa.scale + this.mapa.offset;
        const y = drone.localizacao.y * this.mapa.scale + this.mapa.offset;
        
        this.ctx.fillStyle = '#3b82f6';
        this.ctx.beginPath();
        this.ctx.arc(x, y, 5, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Sombra do drone (indicador de estado)
        this.ctx.strokeStyle = this.getDroneColor(drone.estado);
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, 2 * Math.PI);
        this.ctx.stroke();
        
        this.ctx.fillStyle = 'white';
        this.ctx.font = '10px Arial';
        this.ctx.fillText(`D${drone.id}`, x - 8, y - 10);
    }

    drawRota(entrega) {
        if (!entrega.rota || entrega.rota.length < 2) return;
        
        this.ctx.strokeStyle = '#f59e0b';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([5, 5]);
        this.ctx.beginPath();
        
        entrega.rota.forEach((ponto, index) => {
            const x = ponto.x * this.mapa.scale + this.mapa.offset;
            const y = ponto.y * this.mapa.scale + this.mapa.offset;
            
            if (index === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        });
        
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }

    getEstadoDisplay(estado) {
        const estados = {
            'idle': '💤 Inativo',
            'carregando': '📦 Carregando',
            'em_voo': '🚀 Em Voo',
            'entregando': '🎯 Entregando',
            'retornando': '↩️ Retornando'
        };
        return estados[estado] || estado;
    }

    getDroneColor(estado) {
        const cores = {
            'idle': '#94a3b8',
            'carregando': '#f59e0b',
            'em_voo': '#3b82f6',
            'entregando': '#10b981',
            'retornando': '#ef4444'
        };
        return cores[estado] || '#94a3b8';
    }
}

// Integrar com app principal
document.addEventListener('DOMContentLoaded', () => {
    window.dashboardManager = new DashboardManager(window.droneApp);
    
    // Sobrescrever método loadDashboard do app
    window.droneApp.loadDashboard = () => {
        window.dashboardManager.loadDashboard();
    };
});