import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';

const Cultura = () => {
  const culturaNews = [
    {
      id: 1,
      title: 'Festival Nacional de Cultura Atrai Milhares',
      description: 'Evento em Lubango celebra diversidade cultural das 18 províncias com música, dança e gastronomia.',
      category: 'EVENTOS',
      time: '2 horas atrás',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Artista Angolano Ganha Prêmio em Portugal',
      description: 'Pintor contemporâneo recebe reconhecimento internacional por série sobre identidade africana.',
      category: 'ARTES',
      time: '3 horas atrás',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Livro sobre História de Angola é Best-seller',
      description: 'Obra de autor nacional vende 50 mil cópias e será traduzida para 5 idiomas.',
      category: 'LITERATURA',
      time: '4 horas atrás',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Filme Angolano Selecionado para Festival de Cannes',
      description: 'Produção nacional sobre pós-guerra concorre à Palma de Ouro no maior festival de cinema do mundo.',
      category: 'CINEMA',
      time: '5 horas atrás',
      image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Museu Nacional Expõe Arte Contemporânea',
      description: 'Exposição inédita apresenta 100 obras de artistas angolanos das últimas três décadas.',
      category: 'EXPOSIÇÕES',
      time: '6 horas atrás',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop'
    },
    {
      id: 6,
      title: 'Grupo de Kizomba faz Turnê Europeia',
      description: 'Banda angolana se apresenta em 10 cidades europeias divulgando música nacional.',
      category: 'MÚSICA',
      time: '7 horas atrás',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop'
    }
  ];

  const handleReadMore = (title) => {
    alert(`Abrindo matéria: ${title}`);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cultura</h1>
          <p className="text-xl opacity-90">A rica diversidade cultural angolana e suas expressões artísticas</p>
        </div>
      </section>

      {/* Culture News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {culturaNews.map((news) => (
              <NewsCard
                key={news.id}
                {...news}
                readMore={() => handleReadMore(news.title)}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cultura;
