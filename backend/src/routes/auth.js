import { Router } from 'express';
import { supabase } from '../config/supabase.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

router.post('/signup', async (req, res) => {
  try {
    const { email, password, fullName, name, role = 'student', department = 'Computer Science' } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    const displayName = (fullName || name || email.split('@')[0]).trim();
    const normalizedRole = ['student', 'teacher', 'admin'].includes(String(role).toLowerCase())
      ? String(role).toLowerCase()
      : 'student';

    const { data, error } = await supabase.auth.signUp({
      email: String(email).trim(),
      password,
      options: {
        data: {
          full_name: displayName,
          role: normalizedRole,
          department
        }
      }
    });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    return res.status(201).json({
      success: true,
      user: data.user,
      session: data.session,
      requiresEmailConfirmation: !data.session
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: String(email).trim(),
      password
    });

    if (error) {
      return res.status(401).json({ success: false, error: error.message });
    }

    let profile = null;
    if (data.user && data.session?.access_token) {
      const { data: prof } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle();
      profile = prof || null;
    }

    return res.json({
      success: true,
      user: data.user,
      session: data.session,
      profile
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    const { data: profile, error } = await req.supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user.id)
      .maybeSingle();

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    return res.json({
      success: true,
      user: req.user,
      profile: profile || {
        id: req.user.id,
        email: req.user.email,
        full_name: req.user.user_metadata?.full_name || req.user.email,
        role: req.user.user_metadata?.role || 'student'
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.put('/profile', requireAuth, async (req, res) => {
  try {
    const { full_name, department } = req.body || {};
    const { data, error } = await req.supabase
      .from('profiles')
      .upsert({
        id: req.user.id,
        email: req.user.email,
        full_name: full_name || req.user.user_metadata?.full_name || '',
        department: department || 'Computer Science',
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    return res.json({ success: true, profile: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

