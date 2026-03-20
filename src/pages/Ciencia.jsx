import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';

const Ciencia = () => {
  const cienciaNews = [
    {
      id: 1,
      title: 'Pesquisadores Angolanos Descobrem Nova Espécie',
      description: 'Cientistas identificam novo tipo de planta medicinal na região de Cabinda com propriedades anticancerígenas.',
      category: 'BIOLOGIA',
      time: '1 hora atrás',
      image: 'https://images.unsplash.com/photo-1540206395-68808572332f?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Universidade Desenvolve Vacina contra Malária',
      description: 'Equipe de pesquisadores angolanos cria imunizante com 95% de eficácia em testes clínicos.',
      category: 'MEDICINA',
      time: '3 horas atrás',
      image: 'https://images.unsplash.com/photo-1589519160732-57fc498494f8?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Observatório Astronômico é Inaugurado no Huambo',
      description: 'Primeiro observatório do centro de Angola vai estudar fenômenos celestes e formar astrônomos.',
      category: 'ASTRONOMIA',
      time: '4 horas atrás',
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Projeto de Energia Solar Recebe Financiamento',
      description: 'Iniciativa para levar energia solar a comunidades rurais recebe US$ 200 milhões do banco mundial.',
      category: 'ENERGIA',
      time: '5 horas atrás',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Cientistas Mapeiam Biodiversidade Marinha',
      description: 'Expedição cataloga mais de 500 espécies marinhas na costa angolana, muitas delas desconhecidas.',
      category: 'OCEANOGRAFIA',
      time: '6 horas atrás',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop'
    },
    {
      id: 6,
      title: 'Laboratório de Robótica Abre em Luanda',
      description: 'Centro de pesquisa vai desenvolver robôs para agricultura e indústria nacional.',
      category: 'TECNOLOGIA',
      time: '7 horas atrás',
      image: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=600&h=400&fit=crop'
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Ciência</h1>
          <p className="text-xl opacity-90">Descobertas científicas e avanços tecnológicos impulsionados por Angola</p>
        </div>
      </section>

      {/* Science News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cienciaNews.map((news) => (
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

export default Ciencia;
