import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const usePodcasts = (limit = 10) => {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.getPodcasts(limit);
        setPodcasts(response.data || response);
      } catch (err) {
        setError(err.message);
        console.error('Erro ao buscar podcasts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPodcasts();
  }, [limit]);

  return { podcasts, loading, error };
};

export default usePodcasts;
