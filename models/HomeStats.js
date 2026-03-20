import mongoose from 'mongoose';

const homeStatsSchema = new mongoose.Schema({
  provinces: {
    type: Number,
    default: 18,
    description: 'Número de províncias cobertas'
  },
  monthlyReaders: {
    type: String,
    default: '5M+',
    description: 'Leitores mensais'
  },
  journalists: {
    type: Number,
    default: 200,
    description: 'Número de jornalistas'
  },
  coverage: {
    type: String,
    default: '24/7',
    description: 'Cobertura contínua'
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Método para obter estatísticas ativas
homeStatsSchema.statics.getActiveStats = async function() {
  const stats = await this.findOne({ isActive: true }).sort({ lastUpdated: -1 });
  return stats || {
    provinces: 18,
    monthlyReaders: '5M+',
    journalists: 200,
    coverage: '24/7'
  };
};

export default mongoose.model('HomeStats', homeStatsSchema);
