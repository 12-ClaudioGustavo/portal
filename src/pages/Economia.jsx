import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';

const Economia = () => {
  const economiaNews = [
    {
      id: 1,
      title: 'Sonangol Anuncia Investimento de US$ 20 Bilhões',
      description: 'Companhia petrolífera nacional revela plano estratégico para aumentar produção e explorar novas reservas.',
      category: 'PETRÓLEO',
      time: '2 horas atrás',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Kwanza se Valoriza Frente ao Dólar',
      description: 'Moeda angolana apresenta melhor desempenho em meses impulsionada por exportações.',
      category: 'MERCADO',
      time: '3 horas atrás',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Banco Nacional Reduz Taxa de Juros',
      description: 'Autoridade monetária anuncia corte de 0,5% na taxa básica para estimular economia.',
      category: 'FINANÇAS',
      time: '4 horas atrás',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Porto de Luanda Expande Capacidade',
      description: 'Investimento de US$ 500 milhões vai duplicar capacidade de movimentação de contêineres.',
      category: 'INFRAESTRUTURA',
      time: '5 horas atrás',
      image: 'https://images.unsplash.com/photo-1518976024611-28bf4b48222e?w=600&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Setor Agrícola bate Recorde de Exportação',
      description: 'Angola exporta volume recorde de café e frutas para mercados europeus e asiáticos.',
      category: 'AGRICULTURA',
      time: '6 horas atrás',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&h=400&fit=crop'
    },
    {
      id: 6,
      title: 'Startups Angolanas Captam US$ 50 Milhões',
      description: 'Ecossistema de inovação nacional atrai capital de risco internacional para novas empresas.',
      category: 'TECNOLOGIA',
      time: '7 horas atrás',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop'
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Economia</h1>
          <p className="text-xl opacity-90">Análises e notícias econômicas que impactam o desenvolvimento de Angola</p>
        </div>
      </section>

      {/* Economy News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {economiaNews.map((news) => (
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

export default Economia;
