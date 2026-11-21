import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config();

const { Pool } = pkg;

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const connectionString = process.env.DATABASE_URL;

// Supabase JS Client for Auth & REST
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// PostgreSQL Pool for direct queries
export const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

export const testSupabaseConnection = async () => {
  try {
    const client = await pool.connect();
    const res = await client.query('SELECT NOW()');
    client.release();
    console.log('Successfully connected to Supabase PostgreSQL database at:', res.rows[0].now);
    return true;
  } catch (err) {
    console.error('Failed to connect to Supabase PostgreSQL database:', err.message);
    return false;
  }
};
