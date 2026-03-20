import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Título é obrigatório'],
    trim: true,
    maxlength: [200, 'Título não pode ter mais de 200 caracteres']
  },
  slug: {
    type: String,
    unique: true,
    required: true,
    lowercase: true
  },
  content: {
    type: String,
    required: [true, 'Conteúdo é obrigatório']
  },
  excerpt: {
    type: String,
    maxlength: [300, 'Resumo não pode ter mais de 300 caracteres']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Autor é obrigatório']
  },
  authorName: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['politica', 'economia', 'cultura', 'desporto', 'tecnologia', 'sociedade', 'internacional'],
    required: [true, 'Categoria é obrigatória']
  },
  tags: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['rascunho', 'revisao', 'publicado', 'arquivado'],
    default: 'rascunho'
  },
  featuredImage: {
    type: String
  },
  views: {
    type: Number,
    default: 0,
    min: 0
  },
  readTime: {
    type: Number, // minutos estimados de leitura
    min: 1
  },
  publishedAt: {
    type: Date
  },
  changePercentage: {
    type: String,
    default: '0%'
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  social: {
    facebookShares: { type: Number, default: 0 },
    twitterShares: { type: Number, default: 0 },
    linkedinShares: { type: Number, default: 0 },
    whatsappShares: { type: Number, default: 0 }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Índices
articleSchema.index({ status: 1 });
articleSchema.index({ category: 1 });
articleSchema.index({ author: 1 });
articleSchema.index({ publishedAt: -1 });
articleSchema.index({ views: -1 });
articleSchema.index({ slug: 1 });

// Método para gerar slug
articleSchema.methods.generateSlug = function() {
  const title = this.title.toLowerCase()
    .replace(/[áàâäãåā]/g, 'a')
    .replace(/[éèêē]/g, 'e')
    .replace(/[íìîī]/g, 'i')
    .replace(/[óòôöõō]/g, 'o')
    .replace(/[úùûüū]/g, 'u')
    .replace(/[ñ]/g, 'n')
    .replace(/[ç]/g, 'c')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
  
  return title;
};

// Método para calcular tempo de leitura
articleSchema.methods.calculateReadTime = function() {
  const wordsPerMinute = 200;
  const wordCount = this.content.split(/\s+/).length;
  this.readTime = Math.ceil(wordCount / wordsPerMinute);
};

// Método para formatar visualizações
articleSchema.methods.formatViews = function() {
  if (this.views >= 1000000) {
    return (this.views / 1000000).toFixed(1) + 'M';
  } else if (this.views >= 1000) {
    return (this.views / 1000).toFixed(1) + 'K';
  }
  return this.views.toString();
};

export default mongoose.model('Article', articleSchema);
