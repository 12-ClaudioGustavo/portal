import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useStats = () => {
  const [stats, setStats] = useState({
    provinces: 0,
    readers: '0',
    journalists: 0,
    coverage: '0/0'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.getStats();
        setStats(response.data || response);
      } catch (err) {
        setError(err.message);
        console.error('Erro ao buscar estatísticas:', err);
        // Dados fallback em caso de erro
        setStats({
          provinces: 18,
          readers: '5M+',
          journalists: 200,
          coverage: '24/7'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error };
};

export default useStats;
