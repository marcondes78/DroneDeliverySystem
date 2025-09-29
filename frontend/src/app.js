// frontend/public/src/app.js
class DroneDeliveryApp {
    constructor() {
        this.apiBase = 'http://localhost:3000/api';
        this.currentTab = 'dashboard';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAPIStatus();
        this.loadDashboard();
    }

    setupEventListeners() {
        // Navegação
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Formulário de pedido
        const pedidoForm = document.getElementById('pedido-form');
        if (pedidoForm) {
            pedidoForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.registrarPedido();
            });
        }

        // Atualizar rotas
        const atualizarRotasBtn = document.getElementById('atualizar-rotas');
        if (atualizarRotasBtn) {
            atualizarRotasBtn.addEventListener('click', () => {
                this.loadRotas();
            });
        }
    }

    switchTab(tabName) {
        // Esconder todas as abas
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Remover active de todos os botões
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Mostrar aba selecionada
        const tabElement = document.getElementById(tabName);
        const btnElement = document.querySelector(`[data-tab="${tabName}"]`);
        
        if (tabElement && btnElement) {
            tabElement.classList.add('active');
            btnElement.classList.add('active');
            this.currentTab = tabName;

            // Carregar dados específicos da aba
            switch(tabName) {
                case 'dashboard':
                    this.loadDashboard();
                    break;
                case 'pedidos':
                    this.loadPedidosRecentes();
                    break;
                case 'rotas':
                    this.loadRotas();
                    break;
                case 'drones':
                    this.loadDronesDetalhados();
                    break;
            }
        }
    }

    async checkAPIStatus() {
        try {
            const response = await fetch(`${this.apiBase}/health`);
            const statusElement = document.getElementById('api-status');
            
            if (response.ok) {
                statusElement.className = 'status-online';
                statusElement.innerHTML = '<i class="fas fa-circle"></i> API Online';
                return true;
            } else {
                throw new Error('API offline');
            }
        } catch (error) {
            const statusElement = document.getElementById('api-status');
            statusElement.className = 'status-offline';
            statusElement.innerHTML = '<i class="fas fa-circle"></i> API Offline';
            return false;
        }
    }

    async fetchAPI(endpoint) {
        try {
            const response = await fetch(`${this.apiBase}${endpoint}`);
            if (!response.ok) throw new Error('Erro na requisição');
            return await response.json();
        } catch (error) {
            console.error('Erro API:', error);
            this.showMessage('Erro de conexão com a API', 'error');
            throw error;
        }
    }

    async loadDashboard() {
        try {
            const [pedidosData, dronesData, entregasData] = await Promise.all([
                this.fetchAPI('/pedidos'),
                this.fetchAPI('/drones/status'),
                this.fetchAPI('/entregas')
            ]);

            this.updateStats(pedidosData, dronesData, entregasData);
            this.updateDronesStatus(dronesData);
            this.updateFilaPedidos(pedidosData);
            
        } catch (error) {
            console.error('Erro ao carregar dashboard:', error);
        }
    }

    updateStats(pedidosData, dronesData, entregasData) {
        // Atualizar estatísticas na dashboard
        const totalPedidos = document.getElementById('total-pedidos');
        const dronesAtivos = document.getElementById('drones-ativos');
        const entregasConcluidas = document.getElementById('entregas-concluidas');
        
        if (totalPedidos) totalPedidos.textContent = pedidosData.data?.total || 0;
        if (dronesAtivos) dronesAtivos.textContent = dronesData.drones?.filter(d => d.estado !== 'idle').length || 0;
        if (entregasConcluidas) entregasConcluidas.textContent = entregasData.entregas?.length || 0;
    }

    updateDronesStatus(dronesData) {
        const container = document.getElementById('drones-status');
        if (!container) return;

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
            </div>
        `).join('');
    }

    updateFilaPedidos(pedidosData) {
        const container = document.getElementById('fila-pedidos');
        if (!container) return;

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

    async registrarPedido() {
        const pedido = {
            localizacao: {
                x: parseInt(document.getElementById('localizacao-x').value),
                y: parseInt(document.getElementById('localizacao-y').value)
            },
            peso: parseFloat(document.getElementById('peso').value),
            prioridade: document.getElementById('prioridade').value
        };

        try {
            const response = await fetch(`${this.apiBase}/pedidos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pedido)
            });

            const result = await response.json();
            
            if (result.success) {
                this.showMessage('Pedido registrado com sucesso!', 'success');
                this.loadPedidosRecentes();
                this.loadDashboard(); // Atualizar dashboard
            } else {
                this.showMessage(result.error || 'Erro ao registrar pedido', 'error');
            }
            
        } catch (error) {
            this.showMessage('Erro de conexão ao registrar pedido', 'error');
        }
    }

    async loadPedidosRecentes() {
        try {
            const pedidosData = await this.fetchAPI('/pedidos');
            const container = document.getElementById('lista-pedidos');
            
            if (!container) return;

            container.innerHTML = pedidosData.data.pedidos.slice(0, 10).map(pedido => `
                <div class="pedido-item ${pedido.estado}">
                    <strong>Pedido ${pedido.id}</strong>
                    <span>Local: (${pedido.localizacao.x}, ${pedido.localizacao.y})</span>
                    <span>Peso: ${pedido.peso}kg</span>
                    <span class="prioridade ${pedido.prioridade}">${pedido.prioridade}</span>
                    <span class="estado">${pedido.estado}</span>
                </div>
            `).join('');
            
        } catch (error) {
            console.error('Erro ao carregar pedidos recentes:', error);
        }
    }

    async loadRotas() {
        try {
            const rotasData = await this.fetchAPI('/rotas');
            const container = document.getElementById('lista-rotas');
            
            if (!container) return;

            if (!rotasData.rotas || rotasData.rotas.length === 0) {
                container.innerHTML = '<div class="rota-item">Nenhuma rota ativa</div>';
                return;
            }

            container.innerHTML = rotasData.rotas.map(rota => `
                <div class="rota-item" onclick="droneApp.selecionarRota('${rota.id}')">
                    <h4>Rota ${rota.id}</h4>
                    <div class="rota-info">
                        <span>Drone: ${rota.drone}</span>
                        <span>Pedidos: ${rota.pedidos.length}</span>
                        <span>Distância: ${rota.distanciaTotal}km</span>
                        <span class="estado ${rota.estado}">${rota.estado}</span>
                    </div>
                </div>
            `).join('');
            
        } catch (error) {
            console.error('Erro ao carregar rotas:', error);
        }
    }

    selecionarRota(rotaId) {
        // Implementar detalhes da rota selecionada
        console.log('Rota selecionada:', rotaId);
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

    showMessage(message, type) {
        const messageElement = document.getElementById('form-message');
        if (!messageElement) return;

        messageElement.textContent = message;
        messageElement.className = `message ${type}`;
        
        setTimeout(() => {
            messageElement.textContent = '';
            messageElement.className = 'message';
        }, 3000);
    }
}

// Inicializar app quando DOM carregar
document.addEventListener('DOMContentLoaded', () => {
    window.droneApp = new DroneDeliveryApp();
});