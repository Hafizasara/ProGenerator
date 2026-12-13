import { supabase } from './supabase.js';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api/v1';

function buildUrl(path) {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith('/api/')) return path;
  const cleanBase = API_BASE.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export async function apiFetch(path, options = {}) {
  const { optionalAuth = false, ...fetchOptions } = options;
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;

  if (optionalAuth && !token) {
    return { success: false, skipped: true };
  }

  const headers = {
    'Content-Type': 'application/json',
    ...(fetchOptions.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(buildUrl(path), {
    ...fetchOptions,
    headers
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = json;
    throw err;
  }
  return json;
}

