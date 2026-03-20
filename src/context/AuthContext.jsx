import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const API_URL = 'http://localhost:5000/api';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('zaireNewsToken'));

  useEffect(() => {
    // Verificar se há token e usuário salvos
    const savedToken = localStorage.getItem('zaireNewsToken');
    const savedUser = localStorage.getItem('zaireNewsUser');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      
      // Validar token com o backend
      validateToken(savedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const validateToken = async (token) => {
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        localStorage.setItem('zaireNewsUser', JSON.stringify(data.user));
      } else {
        // Token inválido, limpar dados
        logout();
      }
    } catch (error) {
      console.error('Erro ao validar token:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setUser(data.user);
        setToken(data.token);
        
        // Salvar no localStorage
        localStorage.setItem('zaireNewsToken', data.token);
        localStorage.setItem('zaireNewsUser', JSON.stringify(data.user));
        
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Credenciais inválidas' };
      }
    } catch (error) {
      console.error('Erro no login:', error);
      return { success: false, error: 'Erro ao conectar com o servidor' };
    }
  };

  const register = async (userData) => {
    // Registro não é permitido diretamente - apenas admin pode criar usuários
    return { 
      success: false, 
      error: 'Registro não permitido. Contate o administrador.' 
    };
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('zaireNewsToken');
    localStorage.removeItem('zaireNewsUser');
  };

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user && !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
