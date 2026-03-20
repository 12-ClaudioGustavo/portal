import { createContext, useContext, useState, useEffect } from 'react';

const BroadcastContext = createContext();

export const useBroadcast = () => {
  const context = useContext(BroadcastContext);
  if (!context) {
    throw new Error('useBroadcast must be used within a BroadcastProvider');
  }
  return context;
};

export const BroadcastProvider = ({ children }) => {
  const [breakingNews, setBreakingNews] = useState([]);
  const [liveStreams, setLiveStreams] = useState([]);
  const [activeBreaking, setActiveBreaking] = useState(null);
  const [activeLive, setActiveLive] = useState(null);

  // Buscar breaking news reais da API
  useEffect(() => {
    const fetchBreakingNews = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/breaking-news/active');
        if (response.ok) {
          const data = await response.json();
          if (data.breakingNews) {
            setActiveBreaking(data.breakingNews);
          }
        }

        // Também buscar histórico para o admin
        const listResponse = await fetch('http://localhost:5000/api/breaking-news', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        if (listResponse.ok) {
          const listData = await listResponse.json();
          setBreakingNews(listData.breakingNews || []);
        }
      } catch (error) {
        console.error('Erro ao buscar breaking news:', error);
      }
    };

    fetchBreakingNews();
  }, []);

  const addBreakingNews = async (news) => {
    try {
      const response = await fetch('http://localhost:5000/api/breaking-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(news)
      });

      if (response.ok) {
        const data = await response.json();
        const savedNews = data.breakingNews;

        setBreakingNews(prev => [savedNews, ...prev]);
        setActiveBreaking(savedNews);

        return { success: true, data: savedNews };
      } else {
        throw new Error('Erro ao salvar breaking news');
      }
    } catch (error) {
      console.error('Erro ao adicionar breaking news:', error);
      return { success: false, error: error.message };
    }
  };

  const deactivateBreakingNews = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/breaking-news/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ isActive: false })
      });

      if (response.ok) {
        setBreakingNews(prev =>
          prev.map(b => b._id === id ? { ...b, isActive: false } : b)
        );
        if (activeBreaking?._id === id) {
          setActiveBreaking(null);
        }
      }
    } catch (error) {
      console.error('Erro ao desativar breaking news:', error);
    }
  };

  const reactivateBreakingNews = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/breaking-news/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ isActive: true })
      });

      if (response.ok) {
        const data = await response.json();
        setBreakingNews(prev =>
          prev.map(b => b._id === id ? { ...b, isActive: true } : b)
        );
        setActiveBreaking(data.breakingNews);
      }
    } catch (error) {
      console.error('Erro ao reativar breaking news:', error);
    }
  };

  const startLiveStream = (stream) => {
    const updatedStream = {
      ...stream,
      status: 'active',
      startedAt: new Date(),
      viewers: 0
    };

    setLiveStreams(prev => {
      // Desativar streams anteriores
      const deactivated = prev.map(l => ({ ...l, status: 'inactive' }));
      return [updatedStream, ...deactivated];
    });
    setActiveLive(updatedStream);
  };

  const endLiveStream = (id) => {
    setLiveStreams(prev =>
      prev.map(l => l.id === id ? { ...l, status: 'ended' } : l)
    );
    if (activeLive?.id === id) {
      setActiveLive(null);
    }
  };

  const value = {
    breakingNews,
    liveStreams,
    activeBreaking,
    activeLive,
    addBreakingNews,
    deactivateBreakingNews,
    reactivateBreakingNews,
    startLiveStream,
    endLiveStream
  };

  return (
    <BroadcastContext.Provider value={value}>
      {children}
    </BroadcastContext.Provider>
  );
};
