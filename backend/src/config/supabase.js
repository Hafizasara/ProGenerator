import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Warning: SUPABASE_URL or SUPABASE_ANON_KEY is missing in backend/.env');
}

// Supabase JS Client (HTTPS REST & Auth)
export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

/**
 * Create a request-scoped Supabase client that forwards the caller's Bearer JWT
 * so Supabase Row-Level Security (RLS) policies execute as the authenticated user.
 */
export const getSupabaseForRequest = (req) => {
  const authHeader = req?.headers?.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return createClient(supabaseUrl || '', supabaseAnonKey || '', {
      global: {
        headers: {
          Authorization: authHeader
        }
      }
    });
  }
  return supabase;
};

export const testSupabaseConnection = async () => {
  try {
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('SUPABASE_URL or SUPABASE_ANON_KEY not configured');
    }
    const authRes = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: {
        apikey: supabaseAnonKey
      }
    });
    if (!authRes.ok) {
      throw new Error(`Supabase Auth responded with status ${authRes.status}`);
    }
    return true;
  } catch (err) {
    console.error('Failed to connect to Supabase:', err.message);
    return false;
  }
};
