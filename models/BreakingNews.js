import mongoose from 'mongoose';

const breakingNewsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Título é obrigatório'],
        trim: true,
        maxlength: [200, 'Título não pode ter mais de 200 caracteres']
    },
    description: {
        type: String,
        required: [true, 'Descrição é obrigatória'],
        maxlength: [300, 'Descrição não pode ter mais de 300 caracteres']
    },
    content: {
        type: String,
        required: [true, 'Conteúdo é obrigatório']
    },
    category: {
        type: String,
        default: 'URGENTE',
        uppercase: true
    },
    featuredImage: {
        type: String,
        required: [true, 'Imagem é obrigatória']
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'high'
    },
    durationHours: {
        type: Number,
        required: true,
        default: 24
    },
    expiresAt: {
        type: Date,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    authorName: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Índices
breakingNewsSchema.index({ expiresAt: 1 });
breakingNewsSchema.index({ isActive: 1 });

// Gerar slug antes de validar
breakingNewsSchema.pre('validate', function (next) {
    if (this.title && !this.slug) {
        this.slug = this.title.toLowerCase()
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

        // Add unique suffix
        this.slug += '-' + Math.random().toString(36).substring(2, 7);
    }
    if (typeof next === 'function') next();
});

export default mongoose.model('BreakingNews', breakingNewsSchema);
