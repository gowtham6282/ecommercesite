import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config();
const app = express();
if (!process.env.MONGO_URI) {
  console.error('MONGO_URI is not configured. Create backend/.env from backend/.env.example.');
  process.exit(1);
}
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error('CORS origin is not allowed'));
  }
}));
app.use(express.json());
app.get('/api/health', (_, res) => res.json({
  status: mongoose.connection.readyState === 1 ? 'ok' : 'degraded',
  mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  message: 'Shopzon API is running'
}));
app.get('/', (_, res) => {
  res.json({
    status: 'ok',
    message: 'Shopzon backend is running',
    health: '/api/health',
    frontend: 'http://localhost:5173'
  });
});
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDist = path.resolve(__dirname, '../frontend/dist');
app.use(express.static(frontendDist));
app.get('*', (_, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'), err => {
    if (err) res.status(404).json({ message: 'Frontend build not found. Run npm run build in frontend.' });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Shopzon running on http://0.0.0.0:${PORT}`);
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection failed:', err.message));
