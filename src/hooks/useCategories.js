import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useCategories = () => {
  const [categories, setCategories] = useState(['Todos']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.getCategories();
        const categoriesData = response.data || response;
        
        // Adicionar "Todos" no início e formatar
        const formattedCategories = ['Todos', ...(categoriesData.map(cat => 
          typeof cat === 'string' ? cat : cat.name || cat
        ))];
        
        setCategories(formattedCategories);
      } catch (err) {
        setError(err.message);
        console.error('Erro ao buscar categorias:', err);
        // Dados fallback em caso de erro
        setCategories(['Todos', 'Economia', 'Política', 'Esportes', 'Saúde', 'Tecnologia']);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};

export default useCategories;
