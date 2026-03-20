# Integração com Banco de Dados - Portal Zaire News

## 📋 Visão Geral
O Portal Zaire News agora está configurado para buscar dados dinamicamente do banco de dados através de uma API REST.

## 🔧 Arquivos Criados

### 1. Serviço de API (`src/services/api.js`)
- **Função**: Camada de comunicação com o backend
- **Métodos**: GET, POST, PUT, DELETE
- **Endpoints específicos**: news, podcasts, stats, categories
- **Configuração**: URL base via variável de ambiente

### 2. Hooks Personalizados
- **`useNews.js`**: Busca notícias com suporte a filtros
- **`usePodcasts.js`**: Busca episódios de podcasts
- **`useStats.js`**: Busca estatísticas do portal
- **`useCategories.js`**: Busca categorias disponíveis

### 3. Configuração
- **`.env.example`**: Template de configuração
- **Variável**: `VITE_API_URL`

## 🚀 Como Usar

### 1. Configurar Ambiente
```bash
# Copiar arquivo de exemplo
cp .env.example .env

# Editar com a URL da sua API
VITE_API_URL=http://localhost:3001/api
```

### 2. Estrutura da API

#### Notícias
```
GET    /api/news           - Lista todas as notícias
GET    /api/news/:id       - Busca notícia específica
POST   /api/news           - Cria nova notícia
PUT    /api/news/:id       - Atualiza notícia
DELETE /api/news/:id       - Remove notícia
```

#### Podcasts
```
GET    /api/podcasts       - Lista todos os podcasts
GET    /api/podcasts/:id    - Busca podcast específico
POST   /api/podcasts       - Cria novo podcast
PUT    /api/podcasts/:id    - Atualiza podcast
DELETE /api/podcasts/:id    - Remove podcast
```

#### Estatísticas
```
GET    /api/stats           - Retorna estatísticas do portal
```

#### Categorias
```
GET    /api/categories      - Lista todas as categorias
```

### 3. Formato dos Dados

#### Notícias
```json
{
  "id": 1,
  "title": "Título da Notícia",
  "description": "Descrição completa",
  "content": "Conteúdo completo",
  "category": "ECONOMIA",
  "image": "https://exemplo.com/imagem.jpg",
  "published_at": "3h atrás",
  "status": "published"
}
```

#### Podcasts
```json
{
  "id": 1,
  "title": "Título do Episódio",
  "description": "Descrição do episódio",
  "category": "POLÍTICA",
  "duration": "32 min",
  "image": "https://exemplo.com/imagem.jpg",
  "published_at": "3 dias atrás",
  "status": "published"
}
```

#### Estatísticas
```json
{
  "provinces": 18,
  "readers": "5M+",
  "journalists": 200,
  "coverage": "24/7"
}
```

## 🔄 Funcionalidades Implementadas

### ✅ Carregamento Dinâmico
- Notícias do banco de dados
- Podcasts do banco de dados
- Estatísticas em tempo real
- Categorias dinâmicas

### ✅ Estados de Carregamento
- Indicadores de loading
- Tratamento de erros
- Dados fallback (em caso de falha)

### ✅ Filtros e Busca
- Filtro por categoria
- Paginação (limit)
- Busca por termo

### ✅ Responsividade
- Layout adaptativo
- Estados de carregamento
- Mensagens de erro

## 🛠️ Próximos Passos

### Backend Necessário
Criar API RESTful com os seguintes endpoints:

1. **GET /api/news** - Retorna lista de notícias
2. **GET /api/news/:id** - Retorna notícia específica
3. **GET /api/podcasts** - Retorna lista de podcasts
4. **GET /api/podcasts/:id** - Retorna podcast específico
5. **GET /api/stats** - Retorna estatísticas
6. **GET /api/categories** - Retorna categorias

### Exemplo de Resposta
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Sonangol Anuncia Investimentos",
      "description": "Descrição da notícia...",
      "category": "ECONOMIA",
      "image": "https://...",
      "published_at": "3h atrás"
    }
  ]
}
```

## 🎯 Benefícios

1. **Dados em Tempo Real**: Sempre atualizados
2. **Performance**: Cache inteligente
3. **Escalabilidade**: Fácil expansão
4. **Manutenibilidade**: Código organizado
5. **UX**: Carregamentos suaves

## 🔒 Segurança

- Validação de dados
- Tratamento de erros
- CORS configurado
- Variáveis de ambiente

---

**Status**: ✅ Frontend pronto para integração com backend
