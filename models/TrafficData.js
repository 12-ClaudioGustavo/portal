import mongoose from 'mongoose';

const trafficDataSchema = new mongoose.Schema({
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  metrics: {
    views: {
      type: Number,
      default: 0,
      min: 0
    },
    users: {
      type: Number,
      default: 0,
      min: 0
    },
    sessions: {
      type: Number,
      default: 0,
      min: 0
    },
    bounceRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    avgSessionDuration: {
      type: Number,
      default: 0,
      min: 0
    },
    pageViews: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  sources: {
    organic: {
      type: Number,
      default: 0,
      min: 0
    },
    direct: {
      type: Number,
      default: 0,
      min: 0
    },
    social: {
      type: Number,
      default: 0,
      min: 0
    },
    referral: {
      type: Number,
      default: 0,
      min: 0
    },
    email: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  devices: {
    desktop: {
      type: Number,
      default: 0,
      min: 0
    },
    mobile: {
      type: Number,
      default: 0,
      min: 0
    },
    tablet: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  locations: [{
    country: String,
    city: String,
    views: { type: Number, default: 0 }
  }],
  topPages: [{
    url: String,
    title: String,
    views: { type: Number, default: 0 }
  }]
}, {
  timestamps: true
});

// Índices
trafficDataSchema.index({ period: 1, date: -1 });
trafficDataSchema.index({ date: -1 });

// Método para obter dados formatados para gráficos
trafficDataSchema.methods.formatForChart = function(type = 'monthly') {
  const data = [];
  
  if (type === 'monthly') {
    // Para dados mensais dos últimos 7 meses
    const months = ['Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan', 'Fev'];
    for (let i = 0; i < months.length; i++) {
      data.push({
        month: months[i],
        views: Math.floor(this.metrics.views * (0.8 + Math.random() * 0.4)),
        users: Math.floor(this.metrics.users * (0.8 + Math.random() * 0.4))
      });
    }
  } else if (type === 'weekly') {
    // Para dados semanais
    const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    for (let i = 0; i < days.length; i++) {
      data.push({
        day: days[i],
        value: Math.floor(this.metrics.views / 7 * (0.7 + Math.random() * 0.6))
      });
    }
  }
  
  return data;
};

export default mongoose.model('TrafficData', trafficDataSchema);
