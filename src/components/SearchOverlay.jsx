import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBroadcast } from '../context/BroadcastContext';

const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { breakingNews, liveStreams } = useBroadcast();
  const inputRef = useRef(null);

  // Dados mockados para pesquisa incluindo podcasts
  const mockData = [
    // Breaking News
    ...breakingNews.map(item => ({
      id: `breaking-${item.id}`,
      title: item.title,
      content: item.content,
      type: 'breaking-news',
      category: 'Última Hora',
      url: '/',
      icon: '🚨',
      priority: 'high'
    })),
    
    // Live Streams
    ...liveStreams.map(item => ({
      id: `live-${item.id}`,
      title: item.title,
      content: item.description,
      type: 'live',
      category: item.status === 'active' ? 'Ao Vivo' : 'Agendado',
      url: '/',
      icon: item.status === 'active' ? '🔴' : '⏰',
      priority: item.status === 'active' ? 'high' : 'medium'
    })),
    
    // Podcasts
    {
      id: 'podcast-1',
      title: 'Economia Angolana - Perspectivas 2026',
      content: 'Entrevista com especialistas sobre as perspectivas da economia angolana para 2026...',
      type: 'podcast',
      category: 'Podcast',
      url: '/celepod',
      icon: '🎙️',
      priority: 'medium'
    },
    {
      id: 'podcast-2',
      title: 'Tecnologia e Inovação em Angola',
      content: 'Discussão sobre o cenário tecnológico e startups em Angola...',
      type: 'podcast',
      category: 'Podcast',
      url: '/celepod',
      icon: '🎧',
      priority: 'medium'
    },
    {
      id: 'podcast-3',
      title: 'Política Nacional: Reformas e Impactos',
      content: 'Análise das recentes reformas políticas e seus impactos na sociedade angolana...',
      type: 'podcast',
      category: 'Podcast',
      url: '/celepod',
      icon: '🎙️',
      priority: 'medium'
    },
    {
      id: 'podcast-4',
      title: 'Cultura Angolana: Tradição e Modernidade',
      content: 'Exploração da rica cultura angolana, discutindo como as tradições se mantêm vivas...',
      type: 'podcast',
      category: 'Podcast',
      url: '/celepod',
      icon: '🎧',
      priority: 'medium'
    },
    {
      id: 'podcast-5',
      title: 'Saúde Pública: Desafios e Soluções',
      content: 'Discussão sobre os desafios do sistema de saúde em Angola e possíveis soluções...',
      type: 'podcast',
      category: 'Podcast',
      url: '/celepod',
      icon: '�️',
      priority: 'medium'
    },
    
    // Notícias Mockadas
    {
      id: 'news-1',
      title: 'Angola aprova novo plano de desenvolvimento econômico',
      content: 'O Conselho de Ministros aprovou hoje o plano estratégico para o desenvolvimento econômico...',
      type: 'news',
      category: 'Economia',
      url: '/economia',
      icon: '�',
      priority: 'medium'
    },
    {
      id: 'news-2',
      title: 'Kwanha se valoriza frente ao dólar',
      content: 'O kwanha registou uma valorização significativa nas últimas semanas...',
      type: 'news',
      category: 'Economia',
      url: '/economia',
      icon: '💰',
      priority: 'medium'
    },
    {
      id: 'news-3',
      title: 'Presidente participa de cúpula da SADC',
      content: 'O Presidente da República está participando da cúpula dos líderes da SADC...',
      type: 'news',
      category: 'Mundo',
      url: '/mundo',
      icon: '�',
      priority: 'medium'
    },
    {
      id: 'news-4',
      title: 'Angola lança programa nacional de digitalização',
      content: 'Foi lançado hoje o programa nacional de digitalização dos serviços públicos...',
      type: 'news',
      category: 'Tecnologia',
      url: '/tecnologia',
      icon: '💻',
      priority: 'medium'
    },
    {
      id: 'news-5',
      title: 'Nova ala do Hospital Amizade inicia atendimento',
      content: 'A nova ala do Hospital da Amizade Angola-China iniciou hoje o atendimento...',
      type: 'news',
      category: 'Saúde',
      url: '/',
      icon: '�',
      priority: 'medium'
    }
  ];

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simular delay de pesquisa
    const timer = setTimeout(() => {
      const filtered = mockData.filter(item => {
        const searchLower = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(searchLower) ||
          item.content.toLowerCase().includes(searchLower) ||
          item.category.toLowerCase().includes(searchLower)
        );
      }).sort((a, b) => {
        // Priorizar por tipo e relevância
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        const typeOrder = { 'breaking-news': 0, 'live': 1, 'news': 2, 'podcast': 3 };
        
        if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        return typeOrder[a.type] - typeOrder[b.type];
      });

      setResults(filtered.slice(0, 8)); // Limitar a 8 resultados
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, breakingNews, liveStreams]);

  const handleResultClick = (result) => {
    navigate(result.url);
    onClose();
    setQuery('');
    setResults([]);
  };

  const getTypeStyles = (type) => {
    switch (type) {
      case 'breaking-news':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'live':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'news':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'podcast':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'breaking-news':
        return 'Breaking News';
      case 'live':
        return 'Ao Vivo';
      case 'news':
        return 'Notícia';
      case 'podcast':
        return 'Podcast';
      default:
        return 'Conteúdo';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-start justify-center pt-20">
      <div className="bg-white w-full max-w-3xl mx-4 rounded-lg shadow-2xl">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Pesquisar</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Digite para pesquisar notícias, podcasts, transmissões ao vivo..."
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center"
              >
                <svg className="w-5 h-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            )}
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : query && results.length > 0 ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-500 mb-4">
                {results.length} resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}
              </p>
              {results.map((result) => (
                <div
                  key={result.id}
                  onClick={() => handleResultClick(result)}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors border border-gray-200 hover:border-gray-300"
                >
                  <div className="text-2xl flex-shrink-0">{result.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getTypeStyles(result.type)}`}>
                        {getTypeLabel(result.type)}
                      </span>
                      <span className="text-xs text-gray-500">{result.category}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1 truncate">
                      {result.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {result.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : query && results.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p className="text-gray-500">Nenhum resultado encontrado para "{query}"</p>
              <p className="text-sm text-gray-400 mt-2">Tente usar termos diferentes ou mais genéricos</p>
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <p className="text-gray-500">Digite algo para começar a pesquisar</p>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl mb-2">🚨</div>
                  <p className="text-xs text-gray-600">Breaking News</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">🔴</div>
                  <p className="text-xs text-gray-600">Ao Vivo</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">📰</div>
                  <p className="text-xs text-gray-600">Notícias</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">🎙️</div>
                  <p className="text-xs text-gray-600">Podcasts</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
