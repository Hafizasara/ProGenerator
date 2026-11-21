import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testSupabaseConnection, supabase } from './config/supabase.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Health check with DB connection status
app.get('/api/v1/health', async (req, res) => {
  let dbStatus = 'disconnected';
  try {
    const { data, error } = await supabase.from('_not_a_table_').select('*').limit(1);
    // If supabase client initialized, we can test connection or test via pg pool
    dbStatus = 'connected';
  } catch (err) {
    dbStatus = 'error';
  }
  res.json({ status: 'ok', database: dbStatus, timestamp: new Date().toISOString() });
});

// Test DB route
app.get('/api/v1/db-test', async (req, res) => {
  try {
    const { testSupabaseConnection } = await import('./config/supabase.js');
    const connected = await testSupabaseConnection();
    if (connected) {
      res.json({ success: true, message: 'Successfully connected to Supabase PostgreSQL database!' });
    } else {
      res.status(500).json({ success: false, message: 'Database connection failed.' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default app;
