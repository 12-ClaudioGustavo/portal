import mongoose from 'mongoose';

const liveStreamSchema = new mongoose.Schema({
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
  category: {
    type: String,
    required: true,
    enum: ['POLÍTICA', 'ECONOMIA', 'TECNOLOGIA', 'CULTURA', 'SAÚDE', 'ESPORTES', 'NEGÓCIOS', 'MEIO AMBIENTE']
  },
  duration: {
    type: Number,
    required: true,
    min: 1,
    max: 480 // 8 horas max
  },
  thumbnail: {
    type: String,
    default: 'https://via.placeholder.com/300x169?text=AO+VIVO'
  },
  streamUrl: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'active', 'ended'],
    default: 'scheduled'
  },
  viewers: {
    type: Number,
    default: 0
  },
  maxViewers: {
    type: Number,
    default: 0
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  scheduledFor: {
    type: Date,
    default: null
  },
  startedAt: {
    type: Date,
    default: null
  },
  endedAt: {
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
  },
  recordingUrl: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

// Índices para melhor performance
liveStreamSchema.index({ status: 1, scheduledFor: -1 });
liveStreamSchema.index({ category: 1, status: 1 });
liveStreamSchema.index({ author: 1 });
liveStreamSchema.index({ featured: 1, status: 1 });
liveStreamSchema.index({ startedAt: -1 });

// Método para gerar slug
liveStreamSchema.methods.generateSlug = function() {
  const slug = this.title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  
  this.slug = slug;
  return slug;
};

// Middleware para gerar slug antes de salvar
liveStreamSchema.pre('save', function(next) {
  if (this.isModified('title') && !this.slug) {
    this.generateSlug();
  }
  
  // Definir data de início se status for active e não tiver data
  if (this.isModified('status') && this.status === 'active' && !this.startedAt) {
    this.startedAt = new Date();
  }
  
  // Definir data de término se status for ended e não tiver data
  if (this.isModified('status') && this.status === 'ended' && !this.endedAt) {
    this.endedAt = new Date();
  }
  
  next();
});

const LiveStream = mongoose.model('LiveStream', liveStreamSchema);

export default LiveStream;
