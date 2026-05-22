import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import productRoutes from './routes/products.js';
import categoryRoutes from './routes/categories.js';
import auditRoutes from './routes/audit.js';
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js'; 

const app = express();
app.use(cors()); 
app.use(express.json());

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/mas_ims');
        console.log('✅ MongoDB Connected');
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        process.exit(1);
    }
};

connectDB();

// API Routes
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/auth', authRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 MAS IMS Server running on port ${PORT}`));