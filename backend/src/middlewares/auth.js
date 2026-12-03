import { getSupabaseForRequest, supabase } from '../config/supabase.js';

/**
 * Attaches req.supabase (JWT-scoped client) and req.user (if valid Bearer token provided).
 * Does not reject unauthenticated requests; use requireAuth for protected endpoints.
 */
export async function attachUser(req, _res, next) {
  req.supabase = getSupabaseForRequest(req);
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    req.user = null;
    return next();
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (!error && data?.user) {
      req.user = data.user;
    } else {
      req.user = null;
    }
  } catch {
    req.user = null;
  }
  return next();
}

export function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Please sign in.'
    });
  }
  return next();
}

