import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true,
    maxlength: [100, 'Nome não pode ter mais de 100 caracteres']
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  password: {
    type: String,
    required: [true, 'Senha é obrigatória'],
    minlength: [6, 'Senha deve ter pelo menos 6 caracteres'],
    select: false
  },
  role: {
    type: String,
    enum: ['admin', 'editor', 'journalist', 'designer', 'developer'],
    default: 'journalist'
  },
  department: {
    type: String,
    enum: ['news', 'technology', 'design', 'management', 'marketing'],
    required: [true, 'Departamento é obrigatório']
  },
  avatar: {
    type: String,
    default: function() {
      return `https://i.pravatar.cc/150?u=${this.email}`;
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  permissions: [{
    type: String,
    enum: [
      'create_article',
      'edit_article', 
      'delete_article',
      'publish_article',
      'manage_users',
      'view_analytics',
      'manage_categories'
    ]
  }]
}, {
  timestamps: true
});

// Índices
userSchema.index({ role: 1 });
userSchema.index({ department: 1 });

// Método para hash de senha
userSchema.methods.hashPassword = async function() {
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
};

// Método para verificar senha
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Método para obter usuário público
userSchema.methods.toPublicJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

// Método para definir permissões baseadas no cargo
userSchema.methods.setPermissions = function() {
  const rolePermissions = {
    admin: [
      'create_article', 'edit_article', 'delete_article', 'publish_article',
      'manage_users', 'view_analytics', 'manage_categories'
    ],
    editor: [
      'create_article', 'edit_article', 'publish_article', 'view_analytics'
    ],
    journalist: [
      'create_article', 'edit_article'
    ],
    designer: [
      'create_article', 'edit_article'
    ],
    developer: [
      'manage_categories', 'view_analytics'
    ]
  };
  
  this.permissions = rolePermissions[this.role] || [];
};

export default mongoose.model('User', userSchema);
