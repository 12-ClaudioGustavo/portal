import mongoose from 'mongoose';

const dashboardStatsSchema = new mongoose.Schema({
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  totalViews: {
    type: Number,
    default: 0,
    min: 0
  },
  totalUsers: {
    type: Number,
    default: 0,
    min: 0
  },
  totalArticles: {
    type: Number,
    default: 0,
    min: 0
  },
  totalRevenue: {
    type: Number,
    default: 0,
    min: 0
  },
  publishedArticles: {
    type: Number,
    default: 0,
    min: 0
  },
  draftArticles: {
    type: Number,
    default: 0,
    min: 0
  },
  activeAuthors: {
    type: Number,
    default: 0,
    min: 0
  },
  engagement: {
    likes: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
    shares: { type: Number, default: 0 }
  },
  performance: {
    avgLoadTime: { type: Number, default: 0 }, // segundos
    bounceRate: { type: Number, default: 0 }, // percentagem
    conversionRate: { type: Number, default: 0 } // percentagem
  },
  growth: {
    viewsChange: { type: String, default: '0%' },
    usersChange: { type: String, default: '0%' },
    articlesChange: { type: String, default: '0%' },
    revenueChange: { type: String, default: '0%' }
  },
  topCategories: [{
    name: String,
    count: Number,
    views: Number
  }],
  topAuthors: [{
    name: String,
    articles: Number,
    views: Number
  }],
  recentActivity: [{
    type: {
      type: String,
      enum: ['article_created', 'article_published', 'user_registered', 'comment_added']
    },
    description: String,
    timestamp: { type: Date, default: Date.now },
    user: String
  }]
}, {
  timestamps: true
});

// Índices
dashboardStatsSchema.index({ period: 1, date: -1 });
dashboardStatsSchema.index({ date: -1 });

// Método para obter estatísticas formatadas
dashboardStatsSchema.methods.getFormattedStats = function() {
  return {
    views: this.totalViews,
    users: this.totalUsers,
    articles: this.totalArticles,
    revenue: this.totalRevenue,
    publishedArticles: this.publishedArticles,
    draftArticles: this.draftArticles,
    activeAuthors: this.activeAuthors,
    engagement: this.engagement,
    performance: this.performance,
    growth: this.growth,
    topCategories: this.topCategories,
    topAuthors: this.topAuthors,
    recentActivity: this.recentActivity
  };
};

// Método estático para obter estatísticas atuais
dashboardStatsSchema.statics.getCurrentStats = async function() {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  const stats = await this.findOne({
    period: 'monthly',
    date: {
      $gte: new Date(currentYear, currentMonth, 1),
      $lt: new Date(currentYear, currentMonth + 1, 1)
    }
  }).sort({ date: -1 });
  
  return stats || this.getFallbackStats();
};

// Método estático para estatísticas fallback
dashboardStatsSchema.statics.getFallbackStats = function() {
  return {
    totalViews: 284700,
    totalUsers: 12400,
    totalArticles: 847,
    totalRevenue: 48300,
    growth: {
      viewsChange: '+12.5%',
      usersChange: '+8.2%',
      articlesChange: '+15.3%',
      revenueChange: '+18.7%'
    }
  };
};

export default mongoose.model('DashboardStats', dashboardStatsSchema);
