# 🚀 Agent Flow - Desafio SWE

Sistema de chatbot modular com RouterAgent, KnowledgeAgent e MathAgent, implementado com segurança, observabilidade e infraestrutura moderna.

### 🔀 RouterAgent
- Recebe mensagens dos usuários
- Decide qual agente deve responder
- Gera logs estruturados com detalhes da decisão

### 📚 KnowledgeAgent
- Utiliza RAG baseado em conteúdo de https://ajuda.infinitepay.io/pt-BR/
- Registra fonte da resposta e tempo de execução

### 🧮 MathAgent
- Interpreta e resolve expressões matemáticas simples
- Suporta operações básicas: +, -, *, /, ()

## 🚀 Como Executar Localmente

### Pré-requisitos
- Docker e Docker Compose
- Git

### 2. Executar com Docker Compose
```bash
# Subir todos os serviços
docker-compose up --build

# Ou em background
docker-compose up -d --build

# Ver logs em tempo real
docker-compose logs -f

# Parar os serviços
docker-compose down
```

### 3. Acessar a Aplicação
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Redis Commander** (debug): http://localhost:8081

## ☸️ Deploy no Kubernetes

### 1. Aplicar Manifestos
```bash
# Aplicar todos os manifestos
kubectl apply -f k8s/

# Verificar status
kubectl get pods
kubectl get services

# Ver logs
kubectl logs deployment/chatbot-backend
kubectl logs deployment/chatbot-frontend
```

### 2. Acessar via Port-Forward
```bash
# Frontend
kubectl port-forward service/chatbot-frontend 3000:80

# Backend
kubectl port-forward service/chatbot-backend 8000:8000
```

## 🔐 Segurança

### Sanitização de Input
- Remoção de conteúdo malicioso (HTML, JS)
- Validação de entrada nos agentes

### Prevenção de Prompt Injection
- Mecanismos de defesa mínima nos prompts
- Validação de linguagem e bloqueio de instruções suspeitas

### Tratamento de Erros
- Nunca retorna exceções brutas para o cliente
- Logs estruturados para debugging

## 📊 Observabilidade

### Logs Estruturados
Todos os logs seguem o formato JSON:

```json
{
  "timestamp": "2025-09-02T14:32:12Z",
  "level": "INFO",
  "agent": "RouterAgent",
  "conversation_id": "conv-1234",
  "user_id": "client789",
  "execution_time": 0.15,
  "decision": "KnowledgeAgent"
}
```

### Campos Obrigatórios
- `timestamp`: ISO 8601
- `level`: INFO, DEBUG, ERROR
- `agent`: Router, Knowledge, Math
- `conversation_id`: Identificador da conversa
- `user_id`: Identificador do usuário
- `execution_time`: Tempo em segundos
- `decision`: Decisão tomada ou conteúdo processado

### Visualizar Logs
```bash
# Docker Compose
docker-compose logs -f backend

# Kubernetes
kubectl logs -f deployment/chatbot-backend

# Filtrar por nível
docker-compose logs backend | grep "ERROR"
```

## 🧪 Executar Testes

### Backend
```bash
# Via Docker
docker-compose exec backend npm test

# Local (se tiver Node.js configurado)
cd backend
npm install
npm run test
```

### Frontend
```bash
# Via Docker
docker-compose exec frontend npm test

# Local
cd frontend
npm install
npm test
```

### Testes E2E
```bash
# Testar API completa
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Qual a taxa da maquininha?",
    "user_id": "client789",
    "conversation_id": "conv-test"
  }'
```

## 💬 Exemplos de Mensagens

### Knowledge Agent
- "Qual a taxa da maquininha?"
- "Posso usar meu celular como maquininha?"
- "Como funciona o PIX?"

### Math Agent
- "Quanto é 65 x 3.11?"
- "70 + 12"
- "(42 * 2) / 6"

## 🔧 Configuração de Desenvolvimento

### Variáveis de Ambiente

#### Backend (.env)
```bash
REDIS_URL=redis://localhost:6379
OPENAI_API_KEY=sua_chave_aqui
LOG_LEVEL=DEBUG
ENVIRONMENT=development
PORT=8000
```

#### Frontend (.env)
```bash
REACT_APP_API_URL=http://localhost:8000
```

### Hot Reload Local
```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm start
```
### Railway
```bash
railway login
railway init
railway add --service redis
railway add --service backend
railway add --service frontend
railway up
```

## 🛠️ Troubleshooting

### Problemas Comuns

#### Backend não conecta ao Redis
```bash
# Verificar se Redis está rodando
docker-compose ps redis

# Ver logs do Redis
docker-compose logs redis
```

#### Frontend não carrega
```bash
# Verificar build do frontend
docker-compose logs frontend

# Rebuild sem cache
docker-compose build --no-cache frontend
```

#### Erro de CORS
- Verificar configuração do nginx.conf
- Confirmar que proxy está configurado corretamente

### Debug Modo
```bash
# Subir com Redis Commander para debug
docker-compose --profile debug up -d

# Acessar Redis Commander
open http://localhost:8081
```

## 📊 Monitoramento

### Métricas Disponíveis
- Tempo de resposta por agente
- Número de requisições por conversa
- Taxa de erro por agente
- Uso de cache Redis

### Comandos Úteis
```bash
# Ver métricas do Docker
docker stats

# Monitorar logs em tempo real
docker-compose logs -f --tail=100

# Verificar saúde dos serviços
docker-compose ps
```