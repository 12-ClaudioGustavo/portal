import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';

const Mundo = () => {
  const worldNews = [
    {
      id: 1,
      title: 'ONU convoca cúpula emergencial sobre crise climática',
      description: 'Líderes mundiais se reúnem em Nova York para discutir medidas urgentes contra mudanças climáticas.',
      category: 'INTERNACIONAL',
      time: '1 hora atrás',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'União Europeia anuncia novo pacote de sanções',
      description: 'Bloco europeu impõe restrições comerciais em resposta a conflitos internacionais.',
      category: 'POLÍTICA',
      time: '2 horas atrás',
      image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'China lança nova estação espacial tripulada',
      description: 'Missão marca avanço significativo no programa espacial chinês com tripulação internacional.',
      category: 'CIÊNCIA',
      time: '3 horas atrás',
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Mercados asiáticos apresentam recorde histórico',
      description: 'Bolsas de valores da Ásia atingem patamares nunca antes vistos impulsionadas por tecnologia.',
      category: 'ECONOMIA',
      time: '4 horas atrás',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Descoberto novo tratamento para doenças raras',
      description: 'Pesquisadores europeus desenvolvem terapia genética promissora para condições genéticas.',
      category: 'SAÚDE',
      time: '5 horas atrás',
      image: 'https://images.unsplash.com/photo-1589519160732-57fc498494f8?w=600&h=400&fit=crop'
    },
    {
      id: 6,
      title: 'Festival internacional de cinema anuncia premiados',
      description: 'Cinema africano ganha destaque em importante festival europeu com múltiplas premiações.',
      category: 'CULTURA',
      time: '6 horas atrás',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop'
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Mundo</h1>
          <p className="text-xl opacity-90">As principais notícias internacionais que impactam Angola e o mundo</p>
        </div>
      </section>

      {/* World News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {worldNews.map((news) => (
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

export default Mundo;
