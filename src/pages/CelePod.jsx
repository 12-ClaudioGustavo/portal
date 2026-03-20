import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PodcastCard from '../components/PodcastCard';

const CelePod = () => {
  const [email, setEmail] = useState('');

  const allEpisodes = [
    {
      id: 1,
      title: 'O Futuro da Democracia em Angola',
      description: 'Conversa aprofundada com especialistas políticos sobre os desafios e oportunidades do sistema democrático nacional.',
      category: 'POLÍTICA',
      duration: '45 min',
      time: '2 dias atrás',
      image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=200&fit=crop',
      featured: true
    },
    {
      id: 2,
      title: 'Reformas Tributárias: Impacto na Economia',
      description: 'Análise das novas medidas fiscais e seus impactos na vida dos cidadãos angolanos.',
      category: 'POLÍTICA',
      duration: '32 min',
      time: '3 dias atrás',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Transformação Digital em Angola',
      description: 'Como a tecnologia está modernizando os negócios e a vida cotidiana no país.',
      category: 'TECNOLOGIA',
      duration: '28 min',
      time: '5 dias atrás',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Cultura Angolana: Identidade e Modernidade',
      description: 'Entrevista com artistas sobre a preservação cultural na era globalizada.',
      category: 'CULTURA',
      duration: '38 min',
      time: '1 semana atrás',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop'
    },
    {
      id: 5,
      title: 'Sistema de Saúde Angolano: Avanços e Desafios',
      description: 'Médicos especialistas discutem o sistema de saúde e propostas de melhoria.',
      category: 'SAÚDE',
      duration: '35 min',
      time: '1 semana atrás',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop'
    },
    {
      id: 6,
      title: 'Educação em Angola: Rumo ao Futuro',
      description: 'Educadores debatem os desafios do ensino e as novas metodologias.',
      category: 'EDUCAÇÃO',
      duration: '42 min',
      time: '2 semanas atrás',
      image: 'https://images.unsplash.com/photo-1581833971358-2c8b550490a3?w=400&h=200&fit=crop'
    },
    {
      id: 7,
      title: 'Biodiversidade Angolana: Conservação Urgente',
      description: 'Especialistas ambientais falam sobre as políticas de conservação.',
      category: 'MEIO AMBIENTE',
      duration: '30 min',
      time: '2 semanas atrás',
      image: 'https://images.unsplash.com/photo-1473091534298-04dcbce3278c?w=400&h=200&fit=crop'
    },
    {
      id: 8,
      title: 'Desenvolvimento Sustentável: O Caminho Angola',
      description: 'Especialistas discutem modelos de desenvolvimento sustentável para o país.',
      category: 'DESENVOLVIMENTO',
      duration: '40 min',
      time: '3 semanas atrás',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=200&fit=crop'
    },
    {
      id: 9,
      title: 'Juventude Angolana: Protagonistas do Futuro',
      description: 'Líderes jovens compartilham visões e projetos para transformar Angola.',
      category: 'SOCIEDADE',
      duration: '36 min',
      time: '3 semanas atrás',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=200&fit=crop'
    }
  ];

  const featuredEpisode = allEpisodes.find(ep => ep.featured);
  const regularEpisodes = allEpisodes.filter(ep => !ep.featured);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      alert('✅ Obrigado por se inscrever no CelePod! Você receberá novos episódios em breve.');
      setEmail('');
    } else {
      alert('⚠️ Por favor, insira um email válido.');
    }
  };

  const handleListen = (title) => {
    alert(`Iniciando episódio: ${title}`);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">CelePod</h1>
          <p className="text-xl opacity-90">O podcast oficial do Portal Zaire News - Debates que transformam Angola</p>
          <div className="w-24 h-1 bg-white mx-auto mt-4"></div>
        </div>
      </section>

      {/* Featured Episode */}
      {featuredEpisode && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img src={featuredEpisode.image} alt="Capa do Episódio" className="w-full h-full object-cover" />
                </div>
                <div className="md:w-2/3 p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mr-3">EPISÓDIO DESTAQUE</span>
                    <span className="text-gray-500 text-sm">{featuredEpisode.duration}</span>
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{featuredEpisode.title}</h2>
                  <p className="text-gray-600 mb-6 text-lg">{featuredEpisode.description}</p>
                  <div className="flex items-center mb-6">
                    <img src="https://i.pravatar.cc/100?img=8" alt="Host" className="w-12 h-12 rounded-full mr-4" />
                    <div>
                      <p className="font-semibold">Dr. Pedro Costa</p>
                      <p className="text-gray-600 text-sm">Apresentador • {featuredEpisode.time}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => handleListen(featuredEpisode.title)}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center"
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                      </svg>
                      Ouvir Agora
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition font-semibold">
                      Ver Detalhes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Episodes */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold mb-12">Todos os Episódios</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularEpisodes.map((episode) => (
              <PodcastCard
                key={episode.id}
                {...episode}
                onListen={() => handleListen(episode.title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-8">Sobre o CelePod</h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              O CelePod é o podcast oficial do Portal Zaire News, dedicado a explorar os temas mais relevantes 
              para Angola. Semanalmente, trazemos debates aprofundados com especialistas, análises políticas, 
              entrevistas exclusivas e conversas que inspiram transformação.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Apresentado pelo Dr. Pedro Costa, jornalista com mais de 20 anos de experiência, o CelePod 
              já se consolidou como uma das principais referências em jornalismo audiovisual em Angola, 
              alcançando milhares de ouvintes em todo o país e na diáspora.
            </p>
            
            {/* Host Info */}
            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <img src="https://i.pravatar.cc/150?img=8" alt="Dr. Pedro Costa" className="w-24 h-24 rounded-full mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Dr. Pedro Costa</h4>
              <p className="text-gray-600 mb-4">Apresentador e Editor-Chefe</p>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Jornalista premiado com mais de duas décadas de experiência em cobertura política e econômica. 
                Especialista em política angolana e relações internacionais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-blue-600 text-white rounded-2xl p-8 text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Assine o CelePod</h3>
            <p className="mb-6 opacity-90">
              Receba novos episódios toda semana e fique por dentro dos debates mais importantes de Angola.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Seu email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-3 rounded-lg text-gray-800 border-2 border-transparent"
              />
              <button type="submit" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Assinar Agora
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CelePod;
