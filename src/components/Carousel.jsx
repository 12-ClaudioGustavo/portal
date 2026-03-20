import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchBreakingNews = async () => {
      try {
        setLoading(true);
        // Buscar artigos que são breaking news
        const response = await fetch('http://localhost:5000/api/home/articles?limit=5');
        if (response.ok) {
          const data = await response.json();
          // Filtrar apenas artigos com tag 'breaking-news' ou prioridade alta
          const breakingArticles = (data.articles || []).filter(article => 
            (article.tags && article.tags.includes('breaking-news')) || 
            article.priority === 'high'
          );
          setArticles(breakingArticles);
        }
      } catch (error) {
        console.error('Erro ao buscar breaking news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBreakingNews();
  }, []);

  // Transformar artigos em formato de slides
  const articleSlides = articles.map(article => ({
    id: article.id,
    image: article.featuredImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=600&fit=crop',
    title: article.title,
    subtitle: article.subtitle || article.excerpt || '',
    description: article.description || article.content?.substring(0, 150) + '...' || '',
    category: article.category?.toUpperCase() || 'NOTÍCIA',
    slug: article.slug,
    authorName: article.authorName || 'Equipe Portal Zaire',
    publishedAt: article.publishedAt
  }));

  const slides = articleSlides; // Apenas breaking news, sem fallback
  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (totalSlides > 0) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [totalSlides]);

  if (loading) {
    return (
      <section className="relative h-[600px] overflow-hidden bg-gray-900">
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-center">
            <div className="inline-block w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-lg">Carregando Breaking News...</p>
          </div>
        </div>
      </section>
    );
  }

  if (slides.length === 0) {
    return (
      <section className="relative h-[600px] overflow-hidden bg-gray-900">
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-center">
            <div className="text-6xl mb-4">📰</div>
            <h2 className="text-2xl font-bold mb-2">Nenhuma Breaking News</h2>
            <p className="text-gray-300">Nenhuma notícia de última hora no momento</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <style>{`
        .carousel-slide {
          opacity: 0;
          transition: opacity 0.5s ease-in-out;
        }
        .carousel-slide.active {
          opacity: 1;
        }
        .carousel-indicator {
          transition: all 0.3s ease;
        }
        .carousel-indicator:hover {
          background-color: white;
        }
      `}</style>
      <section className="relative h-[600px] overflow-hidden">
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-slide absolute inset-0 ${index === currentSlide ? 'active' : ''}`}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
            
            {/* Breaking News Badge */}
            <div className="absolute top-6 left-6 z-10">
              <div className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 animate-pulse">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                BREAKING NEWS
              </div>
            </div>
            
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl text-white">
                  <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    {slide.category}
                  </span>
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    {slide.title}
                  </h1>
                  <h2 className="text-xl md:text-2xl mb-4 text-gray-200">
                    {slide.subtitle}
                  </h2>
                  <p className="text-lg text-gray-300 mb-6">
                    {slide.description}
                  </p>
                  
                  {/* Author info */}
                  {slide.authorName && (
                    <div className="flex items-center gap-3 mb-6">
                      <img 
                        src={`https://i.pravatar.cc/100?u=${slide.authorName}`} 
                        alt={slide.authorName} 
                        className="w-10 h-10 rounded-full border-2 border-white/50"
                      />
                      <div>
                        <div className="font-semibold">{slide.authorName}</div>
                        <div className="text-sm text-gray-300">
                          {slide.publishedAt && new Date(slide.publishedAt).toLocaleDateString('pt-PT', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {slide.slug !== '#' ? (
                    <Link 
                      to={`/noticia/${slide.slug}`}
                      className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-lg"
                    >
                      Ler Matéria Completa →
                    </Link>
                  ) : (
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-lg">
                      Ler Matéria Completa →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`carousel-indicator w-3 h-3 bg-white/50 rounded-full ${
                index === currentSlide ? 'bg-white' : ''
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Carousel Navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </section>
    </>
  );
};

export default Carousel;
