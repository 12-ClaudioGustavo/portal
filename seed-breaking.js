import mongoose from 'mongoose';
import BreakingNews from './models/BreakingNews.js';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

async function seedTestData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zaire-portal');
        console.log('Conectado ao MongoDB');

        // Encontrar ou criar um admin
        let admin = await User.findOne({ role: 'admin' });
        if (!admin) {
            console.log('Admin não encontrado, verifique a base de dados.');
            process.exit(1);
        }

        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 24);

        const testNews = new BreakingNews({
            title: "URGENTE: Nova Descoberta Petrolífera no Zaire Impulsiona Economia Local",
            description: "Uma nova reserva foi identificada hoje nas águas profundas do Zaire, prometendo criar milhares de empregos nos próximos meses.",
            content: "A descoberta foi confirmada pelo Ministério dos Recursos Minerais e Petróleo durante uma conferência de imprensa realizada em Mbanza Kongo. Especialistas estimam que a produção possa começar já no próximo trimestre...",
            category: "ECONOMIA",
            featuredImage: "https://images.unsplash.com/photo-1543250881-ff6d2fc8069a?w=1200",
            priority: "high",
            durationHours: 24,
            expiresAt: expiresAt,
            author: admin._id,
            authorName: admin.name,
            isActive: true
        });

        await testNews.save();
        console.log('Dados de teste de Breaking News salvos com sucesso!');
        process.exit(0);
    } catch (error) {
        console.error('Erro ao salvar dados de teste:', error);
        process.exit(1);
    }
}

seedTestData();
