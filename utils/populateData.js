import User from '../models/User.js';
import Article from '../models/Article.js';
import Podcast from '../models/Podcast.js';
import LiveStream from '../models/LiveStream.js';
import TrafficData from '../models/TrafficData.js';
import DashboardStats from '../models/DashboardStats.js';

// Função para popular dados iniciais
export const populateInitialData = async () => {
  try {
    console.log('🔄 Populando dados iniciais...');

    // Verificar se já existem dados
    const existingArticles = await Article.countDocuments();
    const existingPodcasts = await Podcast.countDocuments();
    const existingLiveStreams = await LiveStream.countDocuments();
    const existingTraffic = await TrafficData.countDocuments();
    const existingStats = await DashboardStats.countDocuments();

    if (existingArticles > 0 && existingPodcasts > 0 && existingLiveStreams > 0 && existingTraffic > 0 && existingStats > 0) {
      console.log('✅ Dados iniciais já existem');
      return;
    }

    // Criar artigos iniciais
    if (existingArticles === 0) {
      const articles = [
        {
          title: 'Angola: Crescimento Econômico Acelera',
          slug: 'angola-crescimento-economico-acelera',
          content: 'O crescimento econômico de Angola tem mostrado sinais robustos de recuperação...',
          excerpt: 'Análise detalhada sobre o crescimento econômico de Angola e suas perspectivas futuras.',
          author: null, // Será preenchido depois
          authorName: 'João Santos',
          category: 'economia',
          tags: ['economia', 'angola', 'crescimento'],
          status: 'publicado',
          views: 12400,
          publishedAt: new Date('2025-02-13'),
          changePercentage: '+14%',
          readTime: 5
        },
        {
          title: 'Sonangol Anuncia Novos Investimentos',
          slug: 'sonangol-anuncia-novos-investimentos',
          content: 'A Sonangol revelou planos ambiciosos para novos investimentos no setor petrolífero...',
          excerpt: 'Sonangol apresenta estratégia de expansão e modernização do setor.',
          author: null,
          authorName: 'Maria Silva',
          category: 'economia',
          tags: ['sonangol', 'petróleo', 'investimentos'],
          status: 'publicado',
          views: 8900,
          publishedAt: new Date('2025-02-13'),
          changePercentage: '+6%',
          readTime: 4
        },
        {
          title: 'Reformas Tributárias Impactam Mercado',
          slug: 'reformas-tributarias-impactam-mercado',
          content: 'As novas reformas tributárias implementadas pelo governo estão causando impacto...',
          excerpt: 'Análise das consequências das reformas tributárias no mercado nacional.',
          author: null,
          authorName: 'Pedro Costa',
          category: 'politica',
          tags: ['tributação', 'reformas', 'mercado'],
          status: 'rascunho',
          views: 23400,
          publishedAt: new Date('2025-02-12'),
          changePercentage: '—',
          readTime: 6
        },
        {
          title: 'Pallancas: Celebração Nacional',
          slug: 'pallancas-celebracao-nacional',
          content: 'As palancas africanas conquistaram mais uma vitória importante...',
          excerpt: 'Comemoração em todo o país pela vitória das palancas.',
          author: null,
          authorName: 'Ana Santos',
          category: 'desporto',
          tags: ['palancas', 'desporto', 'celebração'],
          status: 'publicado',
          views: 34200,
          publishedAt: new Date('2025-02-12'),
          changePercentage: '+22%',
          readTime: 3
        },
        {
          title: 'Tecnologia 5G Chega a Luanda',
          slug: 'tecnologia-5g-chega-luanda',
          content: 'A rede 5G começa a ser implementada na capital com promessas de revolução digital...',
          excerpt: 'Luanda recebe os primeiros serviços de internet 5G do país.',
          author: null,
          authorName: 'Carlos Mendes',
          category: 'tecnologia',
          tags: ['5g', 'tecnologia', 'luanda'],
          status: 'publicado',
          views: 15600,
          publishedAt: new Date('2025-02-11'),
          changePercentage: '+18%',
          readTime: 4
        },
        {
          title: 'Cultura Angolana em Destaque Internacional',
          slug: 'cultura-angolana-destaque-internacional',
          content: 'A cultura angolana tem ganhado cada vez mais espaço no cenário internacional...',
          excerpt: 'Artistas angolanos conquistam reconhecimento mundial.',
          author: null,
          authorName: 'Isabel Ferreira',
          category: 'cultura',
          tags: ['cultura', 'arte', 'internacional'],
          status: 'publicado',
          views: 9800,
          publishedAt: new Date('2025-02-10'),
          changePercentage: '+12%',
          readTime: 5
        }
      ];

      // Buscar usuário admin para associar aos artigos
      const adminUser = await User.findOne({ email: 'admin@zairenews.com' });
      
      if (adminUser) {
        articles.forEach(article => {
          article.author = adminUser._id;
        });
      }

      await Article.insertMany(articles);
      console.log('✅ Artigos criados com sucesso');
    }

    // Criar dados de tráfego
    if (existingTraffic === 0) {
      const trafficData = [
        {
          period: 'monthly',
          date: new Date('2025-08-01'),
          metrics: {
            views: 38400,
            users: 9200,
            sessions: 12000,
            bounceRate: 45.2,
            avgSessionDuration: 180,
            pageViews: 45000
          },
          sources: {
            organic: 15000,
            direct: 12000,
            social: 8000,
            referral: 3000,
            email: 400
          },
          devices: {
            desktop: 20000,
            mobile: 16000,
            tablet: 2400
          }
        },
        {
          period: 'monthly',
          date: new Date('2025-09-01'),
          metrics: {
            views: 45100,
            users: 11800,
            sessions: 14500,
            bounceRate: 42.8,
            avgSessionDuration: 195,
            pageViews: 52000
          },
          sources: {
            organic: 18000,
            direct: 14000,
            social: 9500,
            referral: 3500,
            email: 100
          },
          devices: {
            desktop: 23000,
            mobile: 19000,
            tablet: 3100
          }
        },
        {
          period: 'monthly',
          date: new Date('2025-10-01'),
          metrics: {
            views: 41600,
            users: 10400,
            sessions: 13200,
            bounceRate: 44.1,
            avgSessionDuration: 188,
            pageViews: 48000
          },
          sources: {
            organic: 16500,
            direct: 13000,
            social: 8800,
            referral: 3200,
            email: 100
          },
          devices: {
            desktop: 21000,
            mobile: 17500,
            tablet: 3100
          }
        },
        {
          period: 'monthly',
          date: new Date('2025-11-01'),
          metrics: {
            views: 58200,
            users: 15600,
            sessions: 18500,
            bounceRate: 40.5,
            avgSessionDuration: 210,
            pageViews: 68000
          },
          sources: {
            organic: 23000,
            direct: 18000,
            social: 12000,
            referral: 5000,
            email: 200
          },
          devices: {
            desktop: 29000,
            mobile: 26000,
            tablet: 3200
          }
        },
        {
          period: 'monthly',
          date: new Date('2025-12-01'),
          metrics: {
            views: 67800,
            users: 19200,
            sessions: 22000,
            bounceRate: 38.9,
            avgSessionDuration: 225,
            pageViews: 79000
          },
          sources: {
            organic: 27000,
            direct: 22000,
            social: 14500,
            referral: 6000,
            email: 300
          },
          devices: {
            desktop: 34000,
            mobile: 31000,
            tablet: 2800
          }
        },
        {
          period: 'monthly',
          date: new Date('2026-01-01'),
          metrics: {
            views: 72400,
            users: 21400,
            sessions: 24500,
            bounceRate: 37.2,
            avgSessionDuration: 235,
            pageViews: 85000
          },
          sources: {
            organic: 29000,
            direct: 24000,
            social: 16000,
            referral: 6500,
            email: 400
          },
          devices: {
            desktop: 36500,
            mobile: 33500,
            tablet: 2400
          }
        },
        {
          period: 'monthly',
          date: new Date('2026-02-01'),
          metrics: {
            views: 84700,
            users: 25100,
            sessions: 28500,
            bounceRate: 35.8,
            avgSessionDuration: 248,
            pageViews: 98000
          },
          sources: {
            organic: 34000,
            direct: 28000,
            social: 18500,
            referral: 7500,
            email: 700
          },
          devices: {
            desktop: 42500,
            mobile: 39000,
            tablet: 3200
          }
        }
      ];

      await TrafficData.insertMany(trafficData);
      console.log('✅ Dados de tráfego criados com sucesso');
    }

    // Criar estatísticas do dashboard
    if (existingStats === 0) {
      const stats = {
        period: 'monthly',
        date: new Date('2026-02-01'),
        totalViews: 284700,
        totalUsers: 12400,
        totalArticles: 847,
        totalRevenue: 48300,
        publishedArticles: 645,
        draftArticles: 202,
        activeAuthors: 12,
        engagement: {
          likes: 15420,
          comments: 3420,
          shares: 8760
        },
        performance: {
          avgLoadTime: 2.3,
          bounceRate: 35.8,
          conversionRate: 3.2
        },
        growth: {
          viewsChange: '+12.5%',
          usersChange: '+8.2%',
          articlesChange: '+15.3%',
          revenueChange: '+18.7%'
        },
        topCategories: [
          { name: 'economia', count: 234, views: 45000 },
          { name: 'politica', count: 189, views: 38000 },
          { name: 'desporto', count: 156, views: 52000 },
          { name: 'cultura', count: 134, views: 28000 },
          { name: 'tecnologia', count: 134, views: 31000 }
        ],
        topAuthors: [
          { name: 'João Santos', articles: 45, views: 120000 },
          { name: 'Maria Silva', articles: 38, views: 95000 },
          { name: 'Ana Santos', articles: 32, views: 87000 },
          { name: 'Pedro Costa', articles: 28, views: 76000 },
          { name: 'Carlos Mendes', articles: 24, views: 68000 }
        ],
        recentActivity: [
          {
            type: 'article_published',
            description: 'Novo artigo publicado: Angola: Crescimento Econômico',
            timestamp: new Date('2025-02-13T10:30:00'),
            user: 'João Santos'
          },
          {
            type: 'user_registered',
            description: 'Novo usuário registrado: Ana Ferreira',
            timestamp: new Date('2025-02-13T09:15:00'),
            user: 'System'
          },
          {
            type: 'article_created',
            description: 'Rascunho criado: Reformas Tributárias Impactam',
            timestamp: new Date('2025-02-12T16:45:00'),
            user: 'Pedro Costa'
          },
          {
            type: 'comment_added',
            description: 'Novo comentário em: Sonangol Anuncia Investimentos',
            timestamp: new Date('2025-02-12T14:20:00'),
            user: 'Maria Silva'
          }
        ]
      };

      await DashboardStats.create(stats);
      console.log('✅ Estatísticas do dashboard criadas com sucesso');
    }

    // Criar podcasts iniciais
    if (existingPodcasts === 0) {
      const adminUser = await User.findOne({ role: 'admin' });
      
      const podcasts = [
        {
          title: 'Economia Angolana - Perspectivas 2026',
          description: 'Entrevista com especialistas sobre as perspectivas da economia angolana para 2026, incluindo projeções de crescimento e desafios do setor.',
          content: 'Neste episódio especial do CelePod, conversamos com economistas renomados sobre o futuro da economia angolana...',
          category: 'ECONOMIA',
          duration: 45,
          thumbnail: 'https://via.placeholder.com/300x300?text=Economia+2026',
          audioUrl: 'https://example.com/audio/economia-2026.mp3',
          status: 'published',
          plays: 15234,
          author: adminUser?._id,
          publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          tags: ['economia', 'angola', 'crescimento', 'perspectivas'],
          featured: true
        },
        {
          title: 'Tecnologia e Inovação em Angola',
          description: 'Discussão sobre o cenário tecnológico e startups em Angola, com foco em inovação e empreendedorismo local.',
          content: 'Exploramos o ecossistema de startups angolanas e as oportunidades tecnológicas que estão surgindo no país...',
          category: 'TECNOLOGIA',
          duration: 35,
          thumbnail: 'https://via.placeholder.com/300x300?text=Tecnologia',
          audioUrl: 'https://example.com/audio/tecnologia-angola.mp3',
          status: 'published',
          plays: 8900,
          author: adminUser?._id,
          publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          tags: ['tecnologia', 'startups', 'inovação', 'empreendedorismo'],
          featured: false
        },
        {
          title: 'Política Nacional: Reformas e Impactos',
          description: 'Análise das recentes reformas políticas e seus impactos na sociedade angolana, com especialistas em política.',
          content: 'Análise aprofundada das reformas políticas implementadas recentemente e seus efeitos na sociedade angolana...',
          category: 'POLÍTICA',
          duration: 50,
          thumbnail: 'https://via.placeholder.com/300x300?text=Política',
          audioUrl: 'https://example.com/audio/politica-angola.mp3',
          status: 'published',
          plays: 12500,
          author: adminUser?._id,
          publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          tags: ['política', 'reformas', 'governo', 'sociedade'],
          featured: false
        },
        {
          title: 'Cultura Angolana: Tradição e Modernidade',
          description: 'Exploração da rica cultura angolana, discutindo como as tradições se mantêm vivas no mundo moderno.',
          content: 'Conversamos com artistas e especialistas culturais sobre como preservar as tradições angolanas na era moderna...',
          category: 'CULTURA',
          duration: 40,
          thumbnail: 'https://via.placeholder.com/300x300?text=Cultura',
          audioUrl: 'https://example.com/audio/cultura-angola.mp3',
          status: 'draft',
          plays: 6700,
          author: adminUser?._id,
          publishedAt: null,
          tags: ['cultura', 'tradição', 'arte', 'identidade'],
          featured: false
        },
        {
          title: 'Saúde Pública: Desafios e Soluções',
          description: 'Discussão sobre os desafios do sistema de saúde em Angola e possíveis soluções para melhorar o atendimento.',
          content: 'Analisamos os principais desafios do sistema de saúde angolano e discutimos soluções inovadoras...',
          category: 'SAÚDE',
          duration: 55,
          thumbnail: 'https://via.placeholder.com/300x300?text=Saúde',
          audioUrl: 'https://example.com/audio/saude-angola.mp3',
          status: 'published',
          plays: 9800,
          author: adminUser?._id,
          publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          tags: ['saúde', 'sistema', 'atendimento', 'soluções'],
          featured: false
        }
      ];

      await Podcast.insertMany(podcasts);
      console.log('✅ Podcasts iniciais criados com sucesso');
    }

    // Criar live streams iniciais
    if (existingLiveStreams === 0) {
      const adminUser = await User.findOne({ role: 'admin' });
      
      const liveStreams = [
        {
          title: 'Coletiva de Imprensa Presidencial',
          description: 'Presidente discute medidas de emergência econômica com jornalistas e representantes do setor privado.',
          content: 'Sessão especial de coletiva de imprensa para anunciar as novas medidas econômicas...',
          category: 'POLÍTICA',
          duration: 45,
          thumbnail: 'https://via.placeholder.com/300x169?text=AO+VIVO',
          streamUrl: 'https://example.com/stream/presidential-press',
          status: 'active',
          viewers: 12500,
          maxViewers: 15000,
          author: adminUser?._id,
          startedAt: new Date(Date.now() - 15 * 60 * 1000),
          scheduledFor: null,
          endedAt: null,
          tags: ['política', 'economia', 'coletiva', 'imprensa'],
          featured: true
        },
        {
          title: 'Entrevista com Ministro da Economia',
          description: 'Ministro da Economia fala sobre as novas medidas de apoio ao setor privado.',
          content: 'Entrevista exclusiva com o Ministro da Economia sobre as recentes medidas...',
          category: 'ECONOMIA',
          duration: 30,
          thumbnail: 'https://via.placeholder.com/300x169?text=AGENDADO',
          streamUrl: 'https://example.com/stream/economy-minister',
          status: 'scheduled',
          viewers: 0,
          maxViewers: 0,
          author: adminUser?._id,
          startedAt: null,
          scheduledFor: new Date(Date.now() + 6 * 60 * 60 * 1000),
          endedAt: null,
          tags: ['economia', 'ministro', 'entrevista', 'setor privado'],
          featured: false
        },
        {
          title: 'Apresentação do Relatório Trimestral',
          description: 'Apresentação oficial dos resultados do trimestre fiscal.',
          content: 'Análise detalhada dos resultados econômicos do trimestre...',
          category: 'ECONOMIA',
          duration: 45,
          thumbnail: 'https://via.placeholder.com/300x169?text=AGENDADO',
          streamUrl: 'https://example.com/stream/quarterly-report',
          status: 'scheduled',
          viewers: 0,
          maxViewers: 0,
          author: adminUser?._id,
          startedAt: null,
          scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000),
          endedAt: null,
          tags: ['economia', 'relatório', 'trimestral', 'resultados'],
          featured: false
        },
        {
          title: 'Debate: O Futuro da Educação em Angola',
          description: 'Especialistas discutem os desafios e oportunidades do sistema educacional angolano.',
          content: 'Painel com especialistas em educação sobre o futuro do ensino no país...',
          category: 'CULTURA',
          duration: 60,
          thumbnail: 'https://via.placeholder.com/300x169?text=AGENDADO',
          streamUrl: 'https://example.com/stream/education-debate',
          status: 'scheduled',
          viewers: 0,
          maxViewers: 0,
          author: adminUser?._id,
          startedAt: null,
          scheduledFor: new Date(Date.now() + 48 * 60 * 60 * 1000),
          endedAt: null,
          tags: ['educação', 'debate', 'futuro', 'especialistas'],
          featured: false
        },
        {
          title: 'Cultura Angolana: Tradição e Modernidade',
          description: 'Exploração da rica cultura angolana com artistas e especialistas culturais.',
          content: 'Conversa com artistas e especialistas sobre a preservação cultural...',
          category: 'CULTURA',
          duration: 40,
          thumbnail: 'https://via.placeholder.com/300x169?text=ENCERRADA',
          streamUrl: 'https://example.com/stream/culture-talk',
          status: 'ended',
          viewers: 8500,
          maxViewers: 12000,
          author: adminUser?._id,
          startedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          scheduledFor: null,
          endedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          tags: ['cultura', 'tradição', 'arte', 'identidade'],
          featured: false
        }
      ];

      await LiveStream.insertMany(liveStreams);
      console.log('✅ Live streams iniciais criados com sucesso');
    }

    console.log('🎉 Dados iniciais populados com sucesso!');

  } catch (error) {
    console.error('❌ Erro ao popular dados iniciais:', error);
  }
};
