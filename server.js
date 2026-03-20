import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import User from './models/User.js';
import Article from './models/Article.js';
import Podcast from './models/Podcast.js';
import LiveStream from './models/LiveStream.js';
import TrafficData from './models/TrafficData.js';
import DashboardStats from './models/DashboardStats.js';
import HomeStats from './models/HomeStats.js';
import BreakingNews from './models/BreakingNews.js';
import { populateInitialData } from './utils/populateData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Conexão com MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portal-zaire')
  .then(() => console.log('✅ Conectado ao MongoDB'))
  .catch(err => console.error('❌ Erro ao conectar ao MongoDB:', err));

// Middleware de autenticação
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token de acesso necessário' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// Rota de login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validação básica
    if (!email || !password) {
      return res.status(400).json({
        error: 'Email e senha são obrigatórios'
      });
    }

    // Buscar usuário com senha incluída
    const user = await User.findOne({ email, isActive: true }).select('+password');

    if (!user) {
      return res.status(401).json({
        error: 'Credenciais inválidas'
      });
    }

    // Verificar senha
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Credenciais inválidas'
      });
    }

    // Atualizar último login
    user.lastLogin = new Date();
    await user.save();

    // Gerar token JWT
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    // Retornar dados do usuário (sem senha) e token
    res.json({
      success: true,
      token,
      user: user.toPublicJSON()
    });

  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter dados do usuário atual
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      user: user.toPublicJSON()
    });

  } catch (error) {
    console.error('Erro ao obter dados do usuário:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para listar todos os usuários (apenas admin)
app.get('/api/users', authenticateToken, async (req, res) => {
  try {
    // Verificar se é admin
    const currentUser = await User.findById(req.user.userId);

    if (!currentUser || currentUser.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado'
      });
    }

    const users = await User.find({ isActive: true })
      .sort({ createdAt: -1 })
      .select('-password');

    res.json({
      success: true,
      users
    });

  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para criar novo usuário (apenas admin)
app.post('/api/users', authenticateToken, async (req, res) => {
  try {
    // Verificar se é admin
    const currentUser = await User.findById(req.user.userId);

    if (!currentUser || currentUser.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado'
      });
    }

    const { name, email, password, role, department } = req.body;

    // Validação
    if (!name || !email || !password || !role || !department) {
      return res.status(400).json({
        error: 'Todos os campos são obrigatórios'
      });
    }

    // Verificar se usuário já existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: 'Email já cadastrado'
      });
    }

    // Criar novo usuário
    const newUser = new User({
      name,
      email,
      password,
      role,
      department
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      user: newUser.toPublicJSON()
    });

  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter dados do dashboard
app.get('/api/dashboard/stats', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    // Buscar estatísticas reais do banco
    const stats = await DashboardStats.getCurrentStats();

    // Formatar resposta com dados do usuário
    const response = {
      views: stats.totalViews,
      users: stats.totalUsers,
      articles: stats.totalArticles,
      revenue: stats.totalRevenue,
      publishedArticles: stats.publishedArticles,
      draftArticles: stats.draftArticles,
      activeAuthors: stats.activeAuthors,
      engagement: stats.engagement,
      performance: stats.performance,
      growth: stats.growth,
      topCategories: stats.topCategories,
      topAuthors: stats.topAuthors,
      recentActivity: stats.recentActivity,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        avatar: user.avatar,
        permissions: user.permissions
      }
    };

    res.json({
      success: true,
      stats: response
    });

  } catch (error) {
    console.error('Erro ao obter stats do dashboard:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter artigos do dashboard
app.get('/api/dashboard/articles', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    // Buscar artigos reais do banco
    const articles = await Article.find({ isActive: true })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(10)
      .select('title authorName views status publishedAt changePercentage readTime');

    // Formatar artigos para o frontend
    const formattedArticles = articles.map(article => ({
      id: article._id,
      title: article.title,
      author: article.authorName,
      views: article.formatViews(),
      status: article.status === 'publicado' ? 'Publicado' :
        article.status === 'rascunho' ? 'Rascunho' :
          article.status === 'revisao' ? 'Revisão' : 'Arquivado',
      change: article.changePercentage || '—',
      createdAt: article.publishedAt || article.createdAt,
      readTime: article.readTime
    }));

    res.json({
      success: true,
      articles: formattedArticles
    });

  } catch (error) {
    console.error('Erro ao obter artigos do dashboard:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para listar todos os artigos (com filtros)
app.get('/api/articles', authenticateToken, async (req, res) => {
  try {
    const { status, category, search, page = 1, limit = 10 } = req.query;

    // Construir filtro
    const filter = { isActive: true };

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { authorName: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const articles = await Article.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('title authorName views status publishedAt changePercentage readTime excerpt category tags featuredImage createdAt');

    const total = await Article.countDocuments(filter);

    res.json({
      success: true,
      articles,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Erro ao listar artigos:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter um artigo específico
app.get('/api/articles/:id', authenticateToken, async (req, res) => {
  try {
    const article = await Article.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!article) {
      return res.status(404).json({
        error: 'Artigo não encontrado'
      });
    }

    res.json({
      success: true,
      article
    });

  } catch (error) {
    console.error('Erro ao obter artigo:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para criar novo artigo
app.post('/api/articles', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    // Verificar permissões
    if (!user.permissions.includes('create_article')) {
      return res.status(403).json({
        error: 'Sem permissão para criar artigos'
      });
    }

    const {
      title,
      content,
      excerpt,
      category,
      tags,
      status,
      featuredImage
    } = req.body;

    // Validação
    if (!title || !content || !category) {
      return res.status(400).json({
        error: 'Título, conteúdo e categoria são obrigatórios'
      });
    }

    // Criar artigo
    const newArticle = new Article({
      title,
      content,
      excerpt,
      category,
      tags: tags || [],
      status: status || 'rascunho',
      featuredImage,
      author: user._id,
      authorName: req.body.authorName || user.name
    });

    // Gerar slug
    newArticle.slug = newArticle.generateSlug();

    // Calcular tempo de leitura
    newArticle.calculateReadTime();

    // Se for publicado, definir data de publicação
    if (status === 'publicado' && !newArticle.publishedAt) {
      newArticle.publishedAt = new Date();
    }

    await newArticle.save();

    // Atualizar estatísticas
    await updateDashboardStats();

    res.status(201).json({
      success: true,
      article: newArticle
    });

  } catch (error) {
    console.error('Erro ao criar artigo:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para atualizar artigo
app.put('/api/articles/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    const article = await Article.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!article) {
      return res.status(404).json({
        error: 'Artigo não encontrado'
      });
    }

    // Verificar permissões (admin ou autor do artigo)
    if (user.role !== 'admin' && article.author.toString() !== user._id.toString()) {
      if (!user.permissions.includes('edit_article')) {
        return res.status(403).json({
          error: 'Sem permissão para editar este artigo'
        });
      }
    }

    const {
      title,
      content,
      excerpt,
      category,
      tags,
      status,
      featuredImage
    } = req.body;

    // Atualizar campos
    if (title) article.title = title;
    if (content) article.content = content;
    if (excerpt !== undefined) article.excerpt = excerpt;
    if (category) article.category = category;
    if (tags) article.tags = tags;
    if (status) article.status = status;
    if (featuredImage !== undefined) article.featuredImage = featuredImage;

    // Gerar novo slug se título mudou
    if (title && title !== article.title) {
      article.slug = article.generateSlug();
    }

    // Recalcular tempo de leitura se conteúdo mudou
    if (content) {
      article.calculateReadTime();
    }

    // Se status mudou para publicado e não tinha data de publicação
    if (status === 'publicado' && !article.publishedAt) {
      article.publishedAt = new Date();
    }

    await article.save();

    // Atualizar estatísticas
    await updateDashboardStats();

    res.json({
      success: true,
      article
    });

  } catch (error) {
    console.error('Erro ao atualizar artigo:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para excluir artigo (soft delete)
app.delete('/api/articles/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    const article = await Article.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!article) {
      return res.status(404).json({
        error: 'Artigo não encontrado'
      });
    }

    // Verificar permissões (admin ou autor do artigo)
    if (user.role !== 'admin' && article.author.toString() !== user._id.toString()) {
      if (!user.permissions.includes('delete_article')) {
        return res.status(403).json({
          error: 'Sem permissão para excluir este artigo'
        });
      }
    }

    // Soft delete
    article.isActive = false;
    await article.save();

    // Atualizar estatísticas
    await updateDashboardStats();

    res.json({
      success: true,
      message: 'Artigo excluído com sucesso'
    });

  } catch (error) {
    console.error('Erro ao excluir artigo:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Função para atualizar estatísticas do dashboard
const updateDashboardStats = async () => {
  try {
    const totalArticles = await Article.countDocuments({ isActive: true });
    const publishedArticles = await Article.countDocuments({ isActive: true, status: 'publicado' });
    const draftArticles = await Article.countDocuments({ isActive: true, status: 'rascunho' });

    // Calcular views totais
    const articlesWithViews = await Article.find({ isActive: true })
      .select('views');
    const totalViews = articlesWithViews.reduce((sum, article) => sum + (article.views || 0), 0);

    // Atualizar ou criar estatísticas do mês atual
    const currentMonth = new Date();
    const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);

    await DashboardStats.findOneAndUpdate(
      {
        period: 'monthly',
        date: {
          $gte: startOfMonth,
          $lt: endOfMonth
        }
      },
      {
        totalArticles,
        publishedArticles,
        draftArticles,
        totalViews
      },
      { upsert: true, new: true }
    );

  } catch (error) {
    console.error('Erro ao atualizar estatísticas:', error);
  }
};

// Rota para obter dados de tráfego
app.get('/api/dashboard/traffic', authenticateToken, async (req, res) => {
  try {
    // Buscar dados de tráfego mais recentes
    const latestTraffic = await TrafficData.findOne({ period: 'monthly' })
      .sort({ date: -1 });

    if (!latestTraffic) {
      // Se não houver dados, retornar dados padrão
      const defaultTrafficData = [
        { month: "Ago", views: 38400, users: 9200 },
        { month: "Set", views: 45100, users: 11800 },
        { month: "Out", views: 41600, users: 10400 },
        { month: "Nov", views: 58200, users: 15600 },
        { month: "Dez", views: 67800, users: 19200 },
        { month: "Jan", views: 72400, users: 21400 },
        { month: "Fev", views: 84700, users: 25100 },
      ];

      const defaultWeekData = [
        { day: "Seg", value: 3200 },
        { day: "Ter", value: 4100 },
        { day: "Qua", value: 3700 },
        { day: "Qui", value: 5300 },
        { day: "Sex", value: 4900 },
        { day: "Sáb", value: 2800 },
        { day: "Dom", value: 2100 },
      ];

      return res.json({
        success: true,
        trafficData: defaultTrafficData,
        weekData: defaultWeekData
      });
    }

    // Gerar dados formatados para gráficos
    const trafficData = latestTraffic.formatForChart('monthly');
    const weekData = latestTraffic.formatForChart('weekly');

    res.json({
      success: true,
      trafficData,
      weekData
    });

  } catch (error) {
    console.error('Erro ao obter dados de tráfego:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Função para criar usuário admin padrão e popular dados iniciais
const createDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@zairenews.com' });

    if (!existingAdmin) {
      const defaultAdmin = new User({
        name: 'Administrador Portal',
        email: 'admin@zairenews.com',
        password: 'admin123456',
        role: 'admin',
        department: 'management'
      });

      // Hash da senha manualmente
      await defaultAdmin.hashPassword();

      // Definir permissões manualmente
      defaultAdmin.setPermissions();

      await defaultAdmin.save();
      console.log('✅ Usuário admin padrão criado:');
      console.log('   Email: admin@zairenews.com');
      console.log('   Senha: admin123456');
    }

    // Popular dados iniciais das collections
    await populateInitialData();

  } catch (error) {
    console.error('Erro ao criar admin padrão:', error);
  }
};

// Rota para criar novo podcast
app.post('/api/podcasts', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin ou editor
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const podcast = new Podcast({
      ...req.body,
      author: user._id
    });

    await podcast.save();

    res.status(201).json({
      success: true,
      podcast
    });

  } catch (error) {
    console.error('Erro ao criar podcast:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para atualizar podcast
app.put('/api/podcasts/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin ou editor
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({ error: 'Podcast não encontrado' });
    }

    // Verificar se o usuário é o autor ou admin
    if (podcast.author.toString() !== user._id.toString() && user.role !== 'admin') {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    Object.assign(podcast, req.body);
    await podcast.save();

    res.json({
      success: true,
      podcast
    });

  } catch (error) {
    console.error('Erro ao atualizar podcast:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para excluir podcast
app.delete('/api/podcasts/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin
    if (!['admin'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({ error: 'Podcast não encontrado' });
    }

    await Podcast.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Podcast excluído com sucesso'
    });

  } catch (error) {
    console.error('Erro ao excluir podcast:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter live streams (pública - não requer autenticação)
app.get('/api/live-streams', async (req, res) => {
  try {
    const { status, category, limit = 10, page = 1 } = req.query;

    // Construir filtro
    const filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }
    if (category && category !== 'all') {
      filter.category = category;
    }

    // Opções de paginação
    const options = {
      limit: parseInt(limit),
      skip: (parseInt(page) - 1) * parseInt(limit),
      sort: { scheduledFor: -1, startedAt: -1 }
    };

    // Buscar live streams
    const liveStreams = await LiveStream.find(filter, null, options)
      .populate('author', 'name')
      .lean();

    // Contar total para paginação
    const total = await LiveStream.countDocuments(filter);

    // Transformar dados para o formato esperado pelo frontend
    const transformedStreams = liveStreams.map(stream => ({
      id: stream._id,
      title: stream.title,
      description: stream.description,
      category: stream.category,
      duration: stream.duration || 60,
      scheduledFor: stream.scheduledFor,
      startedAt: stream.startedAt,
      endedAt: stream.endedAt,
      status: stream.status,
      thumbnail: stream.thumbnail || 'https://via.placeholder.com/300x169?text=AO+VIVO',
      streamUrl: stream.streamUrl,
      authorName: stream.author?.name || 'CelePod Team',
      viewers: stream.viewers || 0,
      maxViewers: stream.maxViewers || 0
    }));

    res.json({
      success: true,
      liveStreams: transformedStreams,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Erro ao buscar live streams:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para criar nova live stream
app.post('/api/live-streams', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin ou editor
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const liveStream = new LiveStream({
      ...req.body,
      author: user._id
    });

    await liveStream.save();

    res.status(201).json({
      success: true,
      liveStream
    });

  } catch (error) {
    console.error('Erro ao criar live stream:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para atualizar live stream
app.put('/api/live-streams/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin ou editor
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const liveStream = await LiveStream.findById(req.params.id);

    if (!liveStream) {
      return res.status(404).json({ error: 'Live stream não encontrado' });
    }

    // Verificar se o usuário é o autor ou admin
    if (liveStream.author.toString() !== user._id.toString() && user.role !== 'admin') {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    Object.assign(liveStream, req.body);
    await liveStream.save();

    res.json({
      success: true,
      liveStream
    });

  } catch (error) {
    console.error('Erro ao atualizar live stream:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para excluir live stream
app.delete('/api/live-streams/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin
    if (!['admin'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const liveStream = await LiveStream.findById(req.params.id);

    if (!liveStream) {
      return res.status(404).json({ error: 'Live stream não encontrado' });
    }

    await LiveStream.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Live stream excluído com sucesso'
    });

  } catch (error) {
    console.error('Erro ao excluir live stream:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para iniciar live stream
app.post('/api/live-streams/:id/start', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin ou editor
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const liveStream = await LiveStream.findById(req.params.id);

    if (!liveStream) {
      return res.status(404).json({ error: 'Live stream não encontrado' });
    }

    // Verificar se o usuário é o autor ou admin
    if (liveStream.author.toString() !== user._id.toString() && user.role !== 'admin') {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    liveStream.status = 'active';
    liveStream.startedAt = new Date();
    await liveStream.save();

    res.json({
      success: true,
      message: 'Live stream iniciado com sucesso',
      liveStream
    });

  } catch (error) {
    console.error('Erro ao iniciar live stream:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para encerrar live stream
app.post('/api/live-streams/:id/end', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    // Verificar se é admin ou editor
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const liveStream = await LiveStream.findById(req.params.id);

    if (!liveStream) {
      return res.status(404).json({ error: 'Live stream não encontrado' });
    }

    // Verificar se o usuário é o autor ou admin
    if (liveStream.author.toString() !== user._id.toString() && user.role !== 'admin') {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    liveStream.status = 'ended';
    liveStream.endedAt = new Date();
    await liveStream.save();

    res.json({
      success: true,
      message: 'Live stream encerrado com sucesso',
      liveStream
    });

  } catch (error) {
    console.error('Erro ao encerrar live stream:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter artigos da home (pública - não requer autenticação)
app.get('/api/home/articles', async (req, res) => {
  try {
    const { limit = 6, category } = req.query;

    // Construir filtro
    const filter = {
      status: 'publicado',
      isActive: true
    };

    if (category && category !== 'Todos') {
      // Mapear categorias do frontend para o banco
      const categoryMap = {
        'Economia': 'economia',
        'Política': 'politica',
        'Esportes': 'desporto',
        'Saúde': 'sociedade',
        'Tecnologia': 'tecnologia',
        'Cultura': 'cultura'
      };

      const dbCategory = categoryMap[category];
      if (dbCategory) {
        filter.category = dbCategory;
      }
    }

    // Opções de consulta - ordenado por mais recente primeiro
    const options = {
      limit: parseInt(limit),
      sort: { publishedAt: -1 }
    };

    // Buscar artigos
    const articles = await Article.find(filter, null, options)
      .populate('author', 'name')
      .lean();

    // Transformar dados para o formato esperado pelo frontend
    const transformedArticles = articles.map(article => ({
      id: article._id,
      title: article.title,
      desc: article.excerpt || article.content?.substring(0, 150) + '...',
      cat: article.category.toUpperCase(),
      time: formatTimeAgo(article.publishedAt),
      img: article.featuredImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop',
      slug: article.slug,
      authorName: article.authorName,
      views: article.views || 0,
      readTime: article.readTime || 5,
      publishedAt: article.publishedAt
    }));

    res.json({
      success: true,
      articles: transformedArticles
    });

  } catch (error) {
    console.error('Erro ao buscar artigos da home:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter artigo por slug (pública)
app.get('/api/articles/slug/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    // Buscar artigo pelo slug
    const article = await Article.findOne({
      slug: slug,
      status: 'publicado',
      isActive: true
    })
      .populate('author', 'name')
      .lean();

    if (!article) {
      return res.status(404).json({
        success: false,
        error: 'Artigo não encontrado'
      });
    }

    // Incrementar visualizações
    await Article.findByIdAndUpdate(article._id, {
      $inc: { views: 1 }
    });

    res.json({
      success: true,
      article: {
        id: article._id,
        title: article.title,
        content: article.content,
        excerpt: article.excerpt,
        category: article.category,
        tags: article.tags || [],
        featuredImage: article.featuredImage,
        authorName: article.authorName,
        publishedAt: article.publishedAt,
        createdAt: article.createdAt,
        views: (article.views || 0) + 1,
        readTime: article.readTime || 5,
        slug: article.slug
      }
    });

  } catch (error) {
    console.error('Erro ao buscar artigo por slug:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter todos os artigos (pública - com paginação)
app.get('/api/articles/all', async (req, res) => {
  try {
    const { page = 1, limit = 12, category, search } = req.query;

    // Construir filtro
    const filter = {
      status: 'publicado',
      isActive: true
    };

    if (category && category !== 'Todos') {
      const categoryMap = {
        'Economia': 'economia',
        'Política': 'politica',
        'Esportes': 'desporto',
        'Saúde': 'sociedade',
        'Tecnologia': 'tecnologia',
        'Cultura': 'cultura'
      };

      const dbCategory = categoryMap[category];
      if (dbCategory) {
        filter.category = dbCategory;
      }
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }

    // Opções de paginação
    const options = {
      limit: parseInt(limit),
      skip: (parseInt(page) - 1) * parseInt(limit),
      sort: { publishedAt: -1 }
    };

    // Buscar artigos
    const articles = await Article.find(filter, null, options)
      .populate('author', 'name')
      .lean();

    // Contar total para paginação
    const total = await Article.countDocuments(filter);

    // Transformar dados
    const transformedArticles = articles.map(article => ({
      id: article._id,
      title: article.title,
      desc: article.excerpt || article.content?.substring(0, 150) + '...',
      cat: article.category.toUpperCase(),
      time: formatTimeAgo(article.publishedAt),
      img: article.featuredImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop',
      slug: article.slug,
      authorName: article.authorName,
      views: article.views || 0,
      readTime: article.readTime || 5,
      publishedAt: article.publishedAt
    }));

    res.json({
      success: true,
      articles: transformedArticles,
      pagination: {
        current: parseInt(page),
        limit: parseInt(limit),
        total: total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Erro ao buscar todos os artigos:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter estatísticas da home (pública)
app.get('/api/home/stats', async (req, res) => {
  try {
    const stats = await HomeStats.getActiveStats();

    res.json({
      success: true,
      stats: {
        provinces: stats.provinces,
        monthlyReaders: stats.monthlyReaders,
        journalists: stats.journalists,
        coverage: stats.coverage
      }
    });

  } catch (error) {
    console.error('Erro ao buscar estatísticas da home:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter artigo em destaque da home (pública)
app.get('/api/home/featured', async (req, res) => {
  try {
    const featured = await Article.findOne({
      status: 'publicado',
      isActive: true,
      featuredImage: { $exists: true, $ne: null }
    })
      .populate('author', 'name')
      .sort({ publishedAt: -1 })
      .lean();

    if (!featured) {
      return res.json({
        success: true,
        featured: null
      });
    }

    const transformedFeatured = {
      id: featured._id,
      title: featured.title,
      content: featured.content?.substring(0, 300) + '...',
      cat: featured.category.toUpperCase(),
      time: formatTimeAgo(featured.publishedAt),
      img: featured.featuredImage,
      slug: featured.slug,
      authorName: featured.authorName,
      views: featured.views || 0,
      readTime: featured.readTime || 5
    };

    res.json({
      success: true,
      featured: transformedFeatured
    });

  } catch (error) {
    console.error('Erro ao buscar artigo em destaque:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter episódio destacado do podcast (pública)
app.get('/api/home/featured-podcast', async (req, res) => {
  try {
    const featuredPodcast = await Podcast.findOne({
      status: 'published',
      featured: true
    })
      .populate('author', 'name')
      .sort({ publishedAt: -1 })
      .lean();

    // Se não houver podcast destacado, buscar o mais recente
    const podcast = featuredPodcast || await Podcast.findOne({
      status: 'published'
    })
      .populate('author', 'name')
      .sort({ publishedAt: -1 })
      .lean();

    if (!podcast) {
      return res.json({
        success: true,
        featuredPodcast: null
      });
    }

    const transformedPodcast = {
      id: podcast._id,
      title: podcast.title,
      description: podcast.description,
      content: podcast.content || podcast.description,
      category: podcast.category,
      duration: podcast.duration || 45,
      publishedAt: podcast.publishedAt,
      plays: podcast.plays || Math.floor(Math.random() * 20000),
      thumbnail: podcast.thumbnail || 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=700&h=700&fit=crop',
      audioUrl: podcast.audioUrl,
      authorName: podcast.author?.name || 'CelePod Team',
      time: formatTimeAgo(podcast.publishedAt)
    };

    res.json({
      success: true,
      featuredPodcast: transformedPodcast
    });

  } catch (error) {
    console.error('Erro ao buscar podcast em destaque:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Rota para obter podcasts (pública - não requer autenticação)
app.get('/api/podcasts', async (req, res) => {
  try {
    const { status, category, limit = 10, page = 1 } = req.query;

    // Construir filtro
    const filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }
    if (category && category !== 'all') {
      filter.category = category;
    }

    // Opções de paginação
    const options = {
      limit: parseInt(limit),
      skip: (parseInt(page) - 1) * parseInt(limit),
      sort: { publishedAt: -1 }
    };

    // Buscar podcasts
    const podcasts = await Podcast.find(filter, null, options)
      .populate('author', 'name')
      .lean();

    // Contar total para paginação
    const total = await Podcast.countDocuments(filter);

    // Transformar dados para o formato esperado pelo frontend
    const transformedPodcasts = podcasts.map(podcast => ({
      id: podcast._id,
      title: podcast.title,
      description: podcast.description,
      content: podcast.content || podcast.description,
      category: podcast.category,
      duration: podcast.duration || 45,
      publishedAt: podcast.publishedAt,
      plays: podcast.plays || Math.floor(Math.random() * 20000),
      status: podcast.status,
      thumbnail: podcast.thumbnail || 'https://via.placeholder.com/300x300?text=Podcast',
      audioUrl: podcast.audioUrl,
      authorName: podcast.author?.name || 'CelePod Team',
      time: formatTimeAgo(podcast.publishedAt)
    }));

    res.json({
      success: true,
      podcasts: transformedPodcasts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Erro ao buscar podcasts:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// --- BREAKING NEWS ROUTES ---

// Rota pública para obter breaking news ativa
app.get('/api/breaking-news/active', async (req, res) => {
  try {
    const now = new Date();
    const activeNews = await BreakingNews.findOne({
      isActive: true,
      expiresAt: { $gt: now }
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      breakingNews: activeNews
    });
  } catch (error) {
    console.error('Erro ao buscar breaking news ativa:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Listar todas (admin)
app.get('/api/breaking-news', authenticateToken, async (req, res) => {
  try {
    const news = await BreakingNews.find().sort({ createdAt: -1 });
    res.json({ success: true, breakingNews: news });
  } catch (error) {
    console.error('Erro ao listar breaking news:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Criar breaking news (admin/editor)
app.post('/api/breaking-news', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const { title, description, content, category, featuredImage, priority, durationHours } = req.body;

    // Calcular data de expiração
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + (parseInt(durationHours) || 24));

    const newNews = new BreakingNews({
      title,
      description,
      content,
      category,
      featuredImage,
      priority,
      durationHours: parseInt(durationHours) || 24,
      expiresAt,
      author: user._id,
      authorName: user.name
    });

    await newNews.save();
    res.status(201).json({ success: true, breakingNews: newNews });
  } catch (error) {
    console.error('Erro ao criar breaking news:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Atualizar (admin/editor)
app.put('/api/breaking-news/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!['admin', 'editor'].includes(user.role)) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    const { title, description, content, category, featuredImage, priority, durationHours, isActive } = req.body;
    const news = await BreakingNews.findById(req.params.id);

    if (!news) return res.status(404).json({ error: 'Não encontrado' });

    if (title) news.title = title;
    if (description) news.description = description;
    if (content) news.content = content;
    if (category) news.category = category;
    if (featuredImage) news.featuredImage = featuredImage;
    if (priority) news.priority = priority;
    if (isActive !== undefined) news.isActive = isActive;

    if (durationHours) {
      news.durationHours = durationHours;
      const newExpires = new Date(news.createdAt);
      newExpires.setHours(newExpires.getHours() + parseInt(durationHours));
      news.expiresAt = newExpires;
    }

    await news.save();
    res.json({ success: true, breakingNews: news });
  } catch (error) {
    console.error('Erro ao atualizar breaking news:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Excluir (admin)
app.delete('/api/breaking-news/:id', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (user.role !== 'admin') return res.status(403).json({ error: 'Sem permissão' });

    await BreakingNews.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Excluído com sucesso' });
  } catch (error) {
    console.error('Erro ao excluir breaking news:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Função auxiliar para formatar tempo
function formatTimeAgo(date) {
  if (!date) return '';

  const now = new Date();
  const diffMs = now - new Date(date);
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffDays > 0) {
    return `${diffDays} dia${diffDays > 1 ? 's' : ''} atrás`;
  } else if (diffHours > 0) {
    return `${diffHours}h atrás`;
  } else {
    return 'Hoje';
  }
}

// Iniciar servidor
app.listen(PORT, async () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);

  // Criar usuário admin padrão após iniciar
  setTimeout(createDefaultAdmin, 2000);
});

export default app;
