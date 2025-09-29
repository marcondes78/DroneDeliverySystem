# 🚀 Sistema de Entrega por Drones

Sistema de gerenciamento de entregas por drones para uma startup de logística. O sistema simula a alocação de pacotes em drones, considerando capacidade, distância, prioridade e outros fatores.


Funcionalidades Principais:

Alocação inteligente de pacotes: Combina pacotes para maximizar o uso do drone (capacidade e alcance).

Gestão de drones: Capacidade, alcance, bateria e estados (Idle, Carregando, Em voo, Entregando, Retornando).

Sistema de pedidos: Com localização, peso e prioridade (baixa, média, alta).

Otimização de rotas: Calcula a rota mais eficiente para múltiplas entregas.

Simulação de bateria: Consumo de bateria proporcional à distância percorrida.

Obstáculos: Zonas de exclusão aérea que afetam as rotas.


Funcionalidades Avançadas:

API RESTful: Endpoints para gerenciar pedidos, drones e entregas.

Interface web: Dashboard para visualização em tempo real.

Testes unitários e de integração: Cobertura das regras principais.

Testes de carga: Simulação de múltiplos pedidos.


Tecnologias:

Backend: Node.js, Express.js

Frontend: HTML, CSS, JavaScript

Testes: Jest, Supertest, Artillery

Ferramentas: Nodemon, ESLint (opcional)

Estrutura do Projeto:


drone-delivery-system/
├── backend/
│   ├── models/          # Modelos de dados (Drone, Pedido, Entrega)
│   ├── services/        # Lógica de negócio (DroneDeliverySystem)
│   ├── controllers/     # Controladores da API
│   ├── routes/          # Rotas da API
│   ├── utils/           # Utilitários (cálculos, validadores)
│   ├── tests/           # Testes unitários, integração e carga
│   ├── server.js        # Servidor principal
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── index.html   # Página principal
│   │   └── src/
│   │       ├── css/
│   │       ├── js/
│   │       └── ...
│   └── package.json
└── README.md

Como Executar:
Pré-requisitos:
   1.Node.js (versão 14 ou superior)
   2.npm

Instalação:

Clone o repositório:

bash
git clone <url-do-repositorio>
cd drone-delivery-system
Instale as dependências do backend e frontend:

bash
npm run install-all


Executando o Sistema:

1. Inicie o servidor (backend e frontend):

bash
npm run dev

2. Acesse a interface web:
Abra http://localhost:3000 no navegador.


API Endpoints:
GET /api/health - Status da API

GET /api/drones/status - Status dos drones

GET /api/pedidos - Lista pedidos

POST /api/pedidos - Cria novo pedido

GET /api/pedidos/fila - Fila de pedidos pendentes

POST /api/entregas/alocar - Força alocação de entregas

GET /api/entregas - Lista entregas

GET /api/rotas - Lista rotas

Exemplo de criação de pedido:

bash
curl -X POST http://localhost:3000/api/pedidos \
  -H "Content-Type: application/json" \
  -d '{
    "localizacao": {"x": 5, "y": 3},
    "peso": 2.5,
    "prioridade": "alta"
  }'

Testes:

Testes Unitários e Integração:
bash
cd backend
npm test

Testes de Carga:
Inicie o servidor (em outro terminal):

bash
npm run dev
Execute os testes de carga:

bash
npm run load-test
Cobertura de Testes
bash
npm run test:coverage

Regras de Negócio:

1. Capacidade do Drone
Cada drone tem uma capacidade máxima de peso (kg) e alcance (km).
Não é possível alocar um pedido que exceda a capacidade do drone.

2. Prioridades
Pedidos com prioridade mais alta são atendidos primeiro.
Em caso de mesma prioridade, o mais antigo é atendido primeiro.

3. Otimização
O sistema combina pacotes para minimizar o número de viagens.
A rota é calculada para minimizar a distância percorrida.

4. Bateria
A bateria do drone diminui com a distância percorrida.
Se a bateria estiver baixa, o drone não é alocado.

5.Obstáculos
Rotas que passam por obstáculos são evitadas.


Licença
Distribuído sob a licença MIT. Veja LICENSE para mais informações.

Contato
Marconds de Resende - m_resend@yahoo.com.br

Link do Projeto: https://github.com/seu_usuario/drone-delivery-system



🚀 Sistema de Entrega por Drones
Sistema completo de gerenciamento de entregas por drones para uma startup de logística, desenvolvido como desafio técnico para vaga de estágio na DTI.

📋 Descrição do Projeto
Sistema que simula entregas por drones em áreas urbanas, com alocação inteligente de pacotes, gestão de capacidade, distância, prioridades e simulação em tempo real.

🎯 Objetivos Atendidos
✅ Alocação otimizada de pacotes nos drones

✅ Gestão de capacidade e alcance dos drones

✅ Sistema de prioridades (alta, média, baixa)

✅ Simulação de bateria e consumo energético

✅ Obstáculos e zonas de exclusão aérea

✅ API RESTful completa

✅ Interface web em tempo real

✅ Testes unitários e de carga

✅ Documentação técnica

🏗️ Arquitetura do Sistema
text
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

🚀 Como Executar o Projeto
Pré-requisitos
Node.js 16+

npm ou yarn

Instalação e Execução
bash
# Clone o repositório
git clone <url-do-repositorio>
cd drone-delivery-system

# Instale todas as dependências
npm run setup

# Execute o sistema
npm run dev
Acesse: http://localhost:3000

Comandos Disponíveis
bash
# Desenvolvimento
npm run dev              # Backend + Frontend
npm run start            # Produção

# Testes
npm test                 # Testes unitários
npm run test:coverage    # Testes com cobertura
npm run load-test        # Testes de carga

# Demonstração
npm run demo             # Simulação automatizada
🔌 API Endpoints
Pedidos
POST /api/pedidos - Criar novo pedido

GET /api/pedidos - Listar todos os pedidos

GET /api/pedidos/fila - Fila de pedidos pendentes

GET /api/pedidos/estatisticas - Estatísticas dos pedidos

Drones
GET /api/drones/status - Status em tempo real dos drones

POST /api/drones - Adicionar novo drone

Entregas
GET /api/entregas - Listar entregas

POST /api/entregas/alocar - Forçar alocação de entregas

GET /api/rotas - Visualizar rotas das entregas

Sistema
GET /api/health - Health check da API

POST /api/obstaculos - Adicionar obstáculos

Exemplos de Uso
bash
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
🧪 Testes e Qualidade
Suite de Testes Implementada
bash
# Testes unitários
npm test

# Cobertura de testes (>70%)
npm run test:coverage

# Testes de integração
npm run test:integration

# Testes de carga (Artillery)
npm run load-test
Cobertura de Testes
✅ Regras de capacidade e alcance

✅ Sistema de prioridades

✅ Algoritmos de otimização

✅ Gestão de bateria

✅ Detecção de obstáculos

✅ APIs RESTful

✅ Simulação de carga com múltiplos usuários

🎯 Funcionalidades Principais
1. Alocação Inteligente
javascript
// Otimização baseada em:
- Capacidade máxima do drone
- Alcance máximo por viagem  
- Prioridade do pedido
- Distância da entrega
- Combinação ótima de pacotes
2. Gestão de Estados dos Drones
text
Idle → Carregando → Em Voo → Entregando → Retornando → Idle
3. Sistema de Prioridades
Alta: Entregas urgentes (saúde, emergência)

Média: Entregas padrão (e-commerce)

Baixa: Entregas não urgentes

4. Simulação Realista
Consumo de bateria proporcional à distância

Velocidade variável por drone

Obstáculos que afetam as rotas

Tempo de carregamento/entrega

📊 Dashboard e Visualização
Interface Web
✅ Mapa em tempo real das entregas

✅ Status dos drones com bateria

✅ Fila de pedidos ordenada por prioridade

✅ Estatísticas do sistema

✅ Formulário de registro de pedidos

✅ Visualização de rotas

Métricas em Tempo Real
Quantidade de entregas realizadas

Tempo médio por entrega

Drone mais eficiente

Taxa de utilização da capacidade

Nível médio de bateria

🔧 Tecnologias Utilizadas
Backend
Node.js + Express.js

JavaScript ES6+ (módulos)

Jest + Supertest (testes)

Artillery (testes de carga)

UUID (identificadores únicos)

Frontend
HTML5 + CSS3 moderno

JavaScript Vanilla ES6+

Font Awesome (ícones)

CSS Grid + Flexbox

Ferramentas de Desenvolvimento
Nodemon (hot reload)

Jest (test runner)

ESLint (padrões de código)

🎨 Funcionalidades da Interface
Abas Principais
Dashboard - Visão geral do sistema

Registrar Pedido - Formulário de novos pedidos

Visualizar Rotas - Mapas e trajetórias

Status dos Drones - Detalhes técnicos

Componentes Visuais
Gráficos de estatísticas em tempo real

Mapa ASCII com drones e pedidos

Barras de progresso de bateria

Sistema de cores por prioridade

Notificações de status

📈 Otimizações Implementadas
Algoritmos Inteligentes
javascript
1. Combinação ótima de pacotes por viagem
2. Roteamento eficiente (TSP simplificado)
3. Cálculo de score baseado em:
   - Prioridade (50%)
   - Uso de capacidade (30%) 
   - Distância (20%)
Performance
Resposta da API < 100ms

Suporte a 50+ usuários simultâneos

Atualizações em tempo real

Cache inteligente de rotas

🐛 Solução de Problemas
Erros Comuns e Soluções
bash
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
🔮 Próximas Melhorias
Planejadas
Integração com banco de dados (MongoDB/PostgreSQL)

Autenticação JWT

WebSockets para atualizações em tempo real

PWA (Progressive Web App)

Dockerização

CI/CD com GitHub Actions

Avançadas
Machine Learning para otimização de rotas

Simulação de condições climáticas

Integração com APIs de mapas (Google Maps)

Relatórios analíticos avançados

👨‍💻 Desenvolvimento
Para Contribuir
Fork o projeto

Crie uma feature branch (git checkout -b feature/AmazingFeature)

Commit suas mudanças (git commit -m 'Add AmazingFeature')

Push para a branch (git push origin feature/AmazingFeature)

Abra um Pull Request

Padrões de Código
ESLint para qualidade

Testes para novas funcionalidades

Commits semânticos

Documentação atualizada

📄 Licença
Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

👥 Autores
Seu Nome - Desenvolvimento Full Stack - SeuGitHub

🙋‍♂️ Dúvidas Frequentes
Q: Como adicionar um novo drone?

bash
curl -X POST http://localhost:3000/api/drones \
  -H "Content-Type: application/json" \
  -d '{"capacidadeKg": 5, "alcanceKm": 20, "velocidadeKmH": 40}'
Q: Como visualizar as rotas ativas?
Acesse a aba "Visualizar Rotas" no dashboard ou use GET /api/rotas

Q: O sistema suporta quantos drones simultaneamente?
O sistema é escalável e suporta quantos drones forem necessários.

Desenvolvido com 💚 para o processo seletivo da DTI Digital