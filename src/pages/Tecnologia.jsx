import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';

const Tecnologia = () => {
  const techNews = [
    {
      id: 1,
      title: 'Angola Lança Programa Nacional de Digitalização',
      description: 'Governo investe US$ 100 milhões para levar internet a todas as províncias até 2027.',
      category: 'DIGITAL',
      time: '1 hora atrás',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Startup Angolana Desenvolve IA para Saúde',
      description: 'Empresa luandense cria sistema inteligente para diagnóstico médico em áreas remotas.',
      category: 'INTELIGÊNCIA ARTIFICIAL',
      time: '3 horas atrás',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: '5G chega a 10 províncias angolanas',
      description: 'Operadoras completam expansão da rede 5G cobrindo 60% da população nacional.',
      category: 'TELECOMUNICAÇÕES',
      time: '4 horas atrás',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Hub de Inovação abre em Benguela',
      description: 'Novo espaço tecnológico vai abrigar 50 startups e criar 500 empregos diretos.',
      category: 'STARTUPS',
      time: '5 horas atrás',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Fintech Angolana Recebe Prêmio Internacional',
      description: 'Plataforma de pagamentos móveis reconhecida como melhor solução financeira da África.',
      category: 'FINTECH',
      time: '6 horas atrás',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop'
    },
    {
      id: 6,
      title: 'Universidades Criam Curso de Cibersegurança',
      description: 'Primeira graduação especializada em segurança digital da África Central começa em 2026.',
      category: 'EDUCAÇÃO',
      time: '7 horas atrás',
      image: 'https://images.unsplash.com/photo-1581833971358-2c8b550490a3?w=600&h=400&fit=crop'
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tecnologia</h1>
          <p className="text-xl opacity-90">Inovações e avanços tecnológicos que estão transformando Angola</p>
        </div>
      </section>

      {/* Tech News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techNews.map((news) => (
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

export default Tecnologia;
