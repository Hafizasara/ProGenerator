import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testSupabaseConnection } from './config/supabase.js';
import { attachUser } from './middlewares/auth.js';
import authRouter from './routes/auth.js';
import assessmentsRouter from './routes/assessments.js';
import dataRouter from './routes/data.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(attachUser);

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/assessments', assessmentsRouter);
app.use('/api/v1', dataRouter);

// Health check with DB connection status
app.get('/api/v1/health', async (req, res) => {
  const connected = await testSupabaseConnection();
  res.json({
    status: 'ok',
    database: connected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

// Test DB route
app.get('/api/v1/db-test', async (req, res) => {
  try {
    const connected = await testSupabaseConnection();
    if (connected) {
      res.json({ success: true, message: 'Successfully connected to Supabase database!' });
    } else {
      res.status(500).json({ success: false, message: 'Database connection failed.' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default app;
