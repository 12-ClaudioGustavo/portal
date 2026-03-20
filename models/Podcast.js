import mongoose from 'mongoose';

const podcastSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: true,
    maxlength: 500
  },
  content: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['POLÍTICA', 'ECONOMIA', 'TECNOLOGIA', 'CULTURA', 'SAÚDE', 'ESPORTES', 'NEGÓCIOS', 'MEIO AMBIENTE']
  },
  duration: {
    type: Number,
    required: true,
    min: 1,
    max: 180
  },
  thumbnail: {
    type: String,
    default: 'https://via.placeholder.com/300x300?text=Podcast'
  },
  audioUrl: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  },
  plays: {
    type: Number,
    default: 0
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  publishedAt: {
    type: Date,
    default: null
  },
  tags: [{
    type: String,
    trim: true
  }],
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Índices para melhor performance
podcastSchema.index({ status: 1, publishedAt: -1 });
podcastSchema.index({ category: 1, status: 1 });
podcastSchema.index({ author: 1 });
podcastSchema.index({ featured: 1, status: 1 });

// Método para gerar slug
podcastSchema.methods.generateSlug = function() {
  const slug = this.title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  
  this.slug = slug;
  return slug;
};

// Middleware para gerar slug antes de salvar
podcastSchema.pre('save', function(next) {
  if (this.isModified('title') && !this.slug) {
    this.generateSlug();
  }
  
  // Definir data de publicação se status for published e não tiver data
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  
  next();
});

const Podcast = mongoose.model('Podcast', podcastSchema);

export default Podcast;
