# 🚀 Sistema de Entrega por Drones

Sistema d# 🚀 Sistema de Entrega por Drones

Sistema completo de gerenciamento de entregas por drones para uma startup de logística, desenvolvido como desafio técnico para vaga de estágio na DTI.

## 📋 Descrição do Projeto

Sistema que simula entregas por drones em áreas urbanas, com alocação inteligente de pacotes, gestão de capacidade, distância, prioridades e simulação em tempo real.

### 🎯 Objetivos Atendidos

- ✅ Alocação otimizada de pacotes nos drones
- ✅ Gestão de capacidade e alcance dos drones  
- ✅ Sistema de prioridades (alta, média, baixa)
- ✅ Simulação de bateria e consumo energético
- ✅ Obstáculos e zonas de exclusão aérea
- ✅ API RESTful completa
- ✅ Interface web em tempo real
- ✅ Testes unitários e de carga
- ✅ Documentação técnica

## 🏗️ Arquitetura do Sistema

```
drone-delivery-system/
├── 📁 backend/                 # API RESTful e lógica de negócio
│   ├── 📁 models/             # Modelos de dados
│   ├── 📁 services/           # Lógica principal do sistema
│   ├── 📁 controllers/        # Controladores da API
│   ├── 📁 routes/             # Rotas da aplicação
│   ├── 📁 utils/              # Utilitários e helpers
│   ├── 📁 tests/              # Suite de testes
│   ├── 🟨 server.js           # Servidor principal
│   └── 🟨 package.json
├── 📁 frontend/               # Interface web
│   ├── 📁 public/
│   │   ├── 🟨 index.html      # Aplicação principal
│   │   └── 📁 src/
│   │       ├── 📁 css/
│   │       ├── 📁 js/
│   │       └── 🟨 styles.css
│   └── 🟨 package.json
└── 🟨 README.md
```

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js 16+ 
- npm ou yarn

### Instalação e Execução

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd drone-delivery-system

# Instale todas as dependências
npm run setup

# Execute o sistema
npm run dev
```

**Acesse:** http://localhost:3000

### Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev              # Backend + Frontend
npm run start            # Produção

# Testes
npm test                 # Testes unitários
npm run test:coverage    # Testes com cobertura
npm run load-test        # Testes de carga

# Demonstração
npm run demo             # Simulação automatizada
```

## 🔌 API Endpoints

### Pedidos
- `POST /api/pedidos` - Criar novo pedido
- `GET /api/pedidos` - Listar todos os pedidos
- `GET /api/pedidos/fila` - Fila de pedidos pendentes
- `GET /api/pedidos/estatisticas` - Estatísticas dos pedidos

### Drones
- `GET /api/drones/status` - Status em tempo real dos drones
- `POST /api/drones` - Adicionar novo drone

### Entregas
- `GET /api/entregas` - Listar entregas
- `POST /api/entregas/alocar` - Forçar alocação de entregas
- `GET /api/rotas` - Visualizar rotas das entregas

### Sistema
- `GET /api/health` - Health check da API
- `POST /api/obstaculos` - Adicionar obstáculos

### Exemplos de Uso

```bash
# Criar pedido
curl -X POST http://localhost:3000/api/pedidos \
  -H "Content-Type: application/json" \
  -d '{
    "localizacao": {"x": 5, "y": 3},
    "peso": 2.5,
    "prioridade": "alta"
  }'

# Ver status dos drones
curl http://localhost:3000/api/drones/status
```

## 🧪 Testes e Qualidade

### Suite de Testes Implementada

```bash
# Testes unitários
npm test

# Cobertura de testes (>70%)
npm run test:coverage

# Testes de integração
npm run test:integration

# Testes de carga (Artillery)
npm run load-test
```

### Cobertura de Testes
- ✅ Regras de capacidade e alcance
- ✅ Sistema de prioridades
- ✅ Algoritmos de otimização
- ✅ Gestão de bateria
- ✅ Detecção de obstáculos
- ✅ APIs RESTful
- ✅ Simulação de carga com múltiplos usuários

## 🎯 Funcionalidades Principais

### 1. Alocação Inteligente
```javascript
// Otimização baseada em:
- Capacidade máxima do drone
- Alcance máximo por viagem  
- Prioridade do pedido
- Distância da entrega
- Combinação ótima de pacotes
```

### 2. Gestão de Estados dos Drones
```
Idle → Carregando → Em Voo → Entregando → Retornando → Idle
```

### 3. Sistema de Prioridades
- **Alta**: Entregas urgentes (saúde, emergência)
- **Média**: Entregas padrão (e-commerce)
- **Baixa**: Entregas não urgentes

### 4. Simulação Realista
- Consumo de bateria proporcional à distância
- Velocidade variável por drone
- Obstáculos que afetam as rotas
- Tempo de carregamento/entrega

## 📊 Dashboard e Visualização

### Interface Web
- ✅ Mapa em tempo real das entregas
- ✅ Status dos drones com bateria
- ✅ Fila de pedidos ordenada por prioridade
- ✅ Estatísticas do sistema
- ✅ Formulário de registro de pedidos
- ✅ Visualização de rotas

### Métricas em Tempo Real
- Quantidade de entregas realizadas
- Tempo médio por entrega
- Drone mais eficiente
- Taxa de utilização da capacidade
- Nível médio de bateria

## 🔧 Tecnologias Utilizadas

### Backend
- **Node.js** + Express.js
- **JavaScript ES6+** (módulos)
- **Jest** + Supertest (testes)
- **Artillery** (testes de carga)
- **UUID** (identificadores únicos)

### Frontend
- **HTML5** + CSS3 moderno
- **JavaScript Vanilla** ES6+
- **Font Awesome** (ícones)
- **CSS Grid** + Flexbox

### Ferramentas de Desenvolvimento
- **Nodemon** (hot reload)
- **Jest** (test runner)
- **ESLint** (padrões de código)

## 🎨 Funcionalidades da Interface

### Abas Principais
1. **Dashboard** - Visão geral do sistema
2. **Registrar Pedido** - Formulário de novos pedidos
3. **Visualizar Rotas** - Mapas e trajetórias
4. **Status dos Drones** - Detalhes técnicos

### Componentes Visuais
- Gráficos de estatísticas em tempo real
- Mapa ASCII com drones e pedidos
- Barras de progresso de bateria
- Sistema de cores por prioridade
- Notificações de status

## 📈 Otimizações Implementadas

### Algoritmos Inteligentes
```javascript
1. Combinação ótima de pacotes por viagem
2. Roteamento eficiente (TSP simplificado)
3. Cálculo de score baseado em:
   - Prioridade (50%)
   - Uso de capacidade (30%) 
   - Distância (20%)
```

### Performance
- Resposta da API < 100ms
- Suporte a 50+ usuários simultâneos
- Atualizações em tempo real
- Cache inteligente de rotas

## 🐛 Solução de Problemas

### Erros Comuns e Soluções

```bash
# Porta 3000 ocupada
PORT=3001 npm run dev

# Erros de MIME type
# Verificar caminhos estáticos no server.js

# Problemas de CORS
# Habilitar middleware CORS no backend

# Testes falhando
npm cache clean --force
rm -rf node_modules
npm install
```

## 🔮 Próximas Melhorias

### Planejadas
- [ ] Integração com banco de dados (MongoDB/PostgreSQL)
- [ ] Autenticação JWT
- [ ] WebSockets para atualizações em tempo real
- [ ] PWA (Progressive Web App)
- [ ] Dockerização
- [ ] CI/CD com GitHub Actions

### Avançadas
- [ ] Machine Learning para otimização de rotas
- [ ] Simulação de condições climáticas
- [ ] Integração com APIs de mapas (Google Maps)
- [ ] Relatórios analíticos avançados

## 👨‍💻 Desenvolvimento

### Para Contribuir
1. Fork o projeto
2. Crie uma feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Código
- ESLint para qualidade
- Testes para novas funcionalidades
- Commits semânticos
- Documentação atualizada

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Autor

- Marcondes de Resende - *Desenvolvimento Full Stack* - (https://github.com/marcondes78)

## 🙋‍♂️ Dúvidas Frequentes

**Q: Como adicionar um novo drone?**
```bash
curl -X POST http://localhost:3000/api/drones \
  -H "Content-Type: application/json" \
  -d '{"capacidadeKg": 5, "alcanceKm": 20, "velocidadeKmH": 40}'
```

**Q: Como visualizar as rotas ativas?**
Acesse a aba "Visualizar Rotas" no dashboard ou use `GET /api/rotas`

**Q: O sistema suporta quantos drones simultaneamente?**
O sistema é escalável e suporta quantos drones forem necessários.

---

**Desenvolvido com 💚 para o processo seletivo da DTI Digital**
