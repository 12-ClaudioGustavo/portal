import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useBreakingNews = () => {
  const [breakingNews, setBreakingNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBreakingNews = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.get('/breaking-news?status=active&limit=10');
        const data = response.data || response;
        
        setBreakingNews(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
        console.error('Erro ao buscar breaking news:', err);
        setBreakingNews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBreakingNews();
  }, []);

  return { breakingNews, loading, error, hasActiveNews: breakingNews.length > 0 };
};

export default useBreakingNews;
