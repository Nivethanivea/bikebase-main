import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import bikeRoutes from './routes/bikeRoutes';
import favoriteRoutes from './routes/favoriteRoutes';
import errorHandler from './middlewares/errorHandler';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bikes', bikeRoutes);
app.use('/api/favorites', favoriteRoutes);

app.get("/", (req, res) => {
  res.send("🚀 BikeBase API is running!");
});

// Error handling middleware
app.use(errorHandler);

// Database connection
mongoose
  .connect(process.env.MONGO_URL as string, {
    autoIndex: true, // consider false in production for performance
    serverSelectionTimeoutMS: 30000, // fail faster with clear error
    // Dev-only: bypass SSL inspection issues on some networks/antivirus
    tlsAllowInvalidCertificates: process.env.NODE_ENV !== 'production',
  })
  .then(() => {
    console.log('✅ Database connected successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database connection error:', err);
  });
