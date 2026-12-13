import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '', {
  auth: {
    flowType: 'pkce',
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

export async function getCurrentSession() {
  const { data } = await supabase.auth.getSession();
  return data?.session || null;
}

export function getDashboardPathForRole(role) {
  const r = String(role || 'student').toLowerCase();
  if (r === 'teacher') return '/tdashboard';
  if (r === 'admin') return '/adashboard';
  if (r === 'superadmin') return '/superadmindashboard';
  return '/sdashboard';
}

/** Display name from email/password metadata or Google OAuth metadata. */
export function getGoogleDisplayName(user) {
  const m = user?.user_metadata || {};
  return (
    m.full_name ||
    m.name ||
    [m.given_name, m.family_name].filter(Boolean).join(' ').trim() ||
    user?.email?.split('@')[0] ||
    'User'
  );
}

/**
 * Roles a visitor may self-select (email signup下拉 + Google button).
 * Admin/superadmin are never minted from a self-service sign-in choice.
 */
function sanitizeSelfServiceRole(role) {
  return String(role || '').toLowerCase() === 'teacher' ? 'teacher' : 'student';
}

/**
 * Start Google OAuth via Supabase. The browser is redirected to Google,
 * then Supabase redirects back to /auth/callback?role=<intendedRole>,
 * where AuthCallbackView finishes the sign-in and routes by real role.
 */
export async function signInWithGoogle({ intendedRole = 'student' } = {}) {
  const role = sanitizeSelfServiceRole(intendedRole);
  try {
    sessionStorage.setItem('aq_oauth_role', role);
  } catch (e) {
    /* sessionStorage may be unavailable; the ?role= query param is the fallback */
  }
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth/callback?role=${encodeURIComponent(role)}`,
      queryParams: { access_type: 'offline', prompt: 'select_account' }
    }
  });
}

/**
 * Guarantee a public.profiles row exists for a signed-in user.
 * - Existing profile always wins (admin-set roles are never downgraded).
 * - Exception: the DB trigger creates a default 'student' profile the
 *   instant a Google user is created, before we know the role they
 *   picked. A brand-new (<5 min) profile may be upgraded to the
 *   self-selected 'teacher' role; older student profiles are untouched.
 * - brand-new users with no profile row get one from Google metadata.
 */
export async function ensureUserProfile(user, intendedRole) {
  if (!user?.id) return null;
  const wanted = sanitizeSelfServiceRole(intendedRole || user.user_metadata?.role);
  const avatarUrl = user.user_metadata?.avatar_url || user.user_metadata?.picture || null;

  const { data: existing } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (existing) {
    const createdMs = existing.created_at ? Date.parse(existing.created_at) : NaN;
    const isBrandNew = !Number.isNaN(createdMs) && Date.now() - createdMs < 5 * 60 * 1000;
    const displayName = getGoogleDisplayName(user);
    const shouldUpgradeRole = existing.role === 'student' && wanted === 'teacher' && isBrandNew;
    const shouldSyncMeta = (!existing.full_name && displayName) || (!existing.avatar_url && avatarUrl);

    if (shouldUpgradeRole || shouldSyncMeta) {
      const updates = {
        full_name: existing.full_name || displayName,
        avatar_url: existing.avatar_url || avatarUrl
      };
      if (shouldUpgradeRole) updates.role = 'teacher';
      const { data: updated } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .maybeSingle();
      if (updated) return updated;
    }
    return existing;
  }

  const payload = {
    id: user.id,
    email: user.email,
    full_name: getGoogleDisplayName(user),
    role: wanted,
    department: user.user_metadata?.department || 'Computer Science',
    avatar_url: avatarUrl
  };

  const { data: inserted, error } = await supabase
    .from('profiles')
    .insert(payload)
    .select()
    .maybeSingle();
  if (!error && inserted) return inserted;

  // Trigger may have created the row concurrently — fetch whatever exists.
  const { data: refetched } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();
  return refetched || payload;
}

export async function getCurrentUserProfile() {
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData?.session?.user;
  if (!user) {
    try {
      const saved = localStorage.getItem('autoquiz_faculty_session');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.email) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  return (
    profile || {
      id: user.id,
      email: user.email,
      full_name: getGoogleDisplayName(user),
      role: user.user_metadata?.role || 'student',
      department: user.user_metadata?.department || 'Computer Science',
      avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture || null
    }
  );
}

