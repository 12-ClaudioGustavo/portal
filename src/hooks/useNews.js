import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useNews = (category = null, limit = 10) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.getNews(limit, category);
        setNews(response.data || response);
      } catch (err) {
        setError(err.message);
        console.error('Erro ao buscar notícias:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category, limit]);

  return { news, loading, error };
};

export default useNews;
