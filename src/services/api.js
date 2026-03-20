// Serviço de API para comunicação com o backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
  // Método genérico para fazer requisições
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erro na API:', error);
      throw error;
    }
  }

  // GET - Buscar dados
  async get(endpoint) {
    return this.request(endpoint);
  }

  // POST - Criar dados
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // PUT - Atualizar dados
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // DELETE - Remover dados
  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }

  // Métodos específicos para breaking news
  async getBreakingNews(limit = 10, status = 'active') {
    return this.get(`/breaking-news?limit=${limit}&status=${status}`);
  }

  async getBreakingNewsById(id) {
    return this.get(`/breaking-news/${id}`);
  }

  async createBreakingNews(breakingNewsData) {
    return this.post('/breaking-news', breakingNewsData);
  }

  async updateBreakingNews(id, breakingNewsData) {
    return this.put(`/breaking-news/${id}`, breakingNewsData);
  }

  async deleteBreakingNews(id) {
    return this.delete(`/breaking-news/${id}`);
  }

  // Métodos específicos para notícias
  async getNews(limit = 10, category = null) {
    let endpoint = `/news?limit=${limit}`;
    if (category) {
      endpoint += `&category=${category}`;
    }
    return this.get(endpoint);
  }

  async getNewsById(id) {
    return this.get(`/news/${id}`);
  }

  async createNews(newsData) {
    return this.post('/news', newsData);
  }

  async updateNews(id, newsData) {
    return this.put(`/news/${id}`, newsData);
  }

  async deleteNews(id) {
    return this.delete(`/news/${id}`);
  }

  // Métodos específicos para podcasts
  async getPodcasts(limit = 10) {
    return this.get(`/podcasts?limit=${limit}`);
  }

  async getPodcastById(id) {
    return this.get(`/podcasts/${id}`);
  }

  // Métodos específicos para estatísticas
  async getStats() {
    return this.get('/stats');
  }

  // Métodos específicos para categorias
  async getCategories() {
    return this.get('/categories');
  }
}

// Exportar instância única do serviço
export const apiService = new ApiService();
export default apiService;
