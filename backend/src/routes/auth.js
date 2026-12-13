import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
import { supabase } from '../config/supabase.js';
import { requireAuth } from '../middlewares/auth.js';
import crypto from 'crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sendInvitationEmail, sendInvitationRevokedEmail } from '../services/emailService.js';

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INVITE_STORE_PATH = path.resolve(__dirname, '../../.invite-codes.json');

// Persistent store for invitation codes across server restarts
const invitationCodes = new Map();

function loadInvitationCodes() {
  try {
    if (!fs.existsSync(INVITE_STORE_PATH)) return;
    const raw = fs.readFileSync(INVITE_STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      for (const [code, data] of Object.entries(parsed)) {
        invitationCodes.set(code, {
          ...data,
          expiresAt: data.expiresAt ? new Date(data.expiresAt) : new Date(0),
          createdAt: data.createdAt ? new Date(data.createdAt) : new Date()
        });
      }
    }
  } catch (err) {
    console.warn('Could not load saved invitation codes:', err.message);
  }
}

function persistInvitationCodes() {
  try {
    const serializable = Object.fromEntries(invitationCodes.entries());
    fs.writeFileSync(INVITE_STORE_PATH, JSON.stringify(serializable, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not persist invitation codes:', err.message);
  }
}

loadInvitationCodes();

// Generate a unique 8-character invitation code
function generateInvitationCode() {
  const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return code;
}

const DEPARTMENT_CODES = {
  'computer science': 'CS',
  'software engineering': 'SE',
  'electrical engineering': 'EE',
  'mechanical technology': 'ME',
  'civil technology': 'CE',
  'artificial intelligence': 'AI'
};

function getDepartmentCode(department = 'Computer Science') {
  const normalized = String(department || '').trim().toLowerCase();
  return DEPARTMENT_CODES[normalized] || normalized.slice(0, 2).toUpperCase() || 'CS';
}

// Store invitation code with expiry
function storeInvitationCode(code, data) {
  invitationCodes.set(code, {
    ...data,
    used: false,
    createdAt: new Date()
  });
  persistInvitationCodes();
  return code;
}

// Verify invitation code
function verifyInvitationCode(code, email = '') {
  const normalizedCode = String(code || '').trim().toUpperCase();
  const stored = invitationCodes.get(normalizedCode);
  if (!stored) return { valid: false, error: 'Invalid or expired invitation code' };

  if (email && stored.email.toLowerCase() !== String(email).trim().toLowerCase()) {
    return { valid: false, error: 'This invitation code does not match the provided email address' };
  }

  if (stored.used) return { valid: false, error: 'This invitation code has already been used' };

  if (new Date() > new Date(stored.expiresAt)) {
    invitationCodes.delete(normalizedCode);
    persistInvitationCodes();
    persistInvitationCodes();
    return { valid: false, error: 'This invitation code has expired' };
  }

  return { valid: true, normalizedCode, code: stored };
}

router.post('/signup', async (req, res) => {
  try {
    const { email, password, fullName, name, role = 'student', department = 'Computer Science' } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    const displayName = (fullName || name || email.split('@')[0]).trim();
    const normalizedRole = ['student', 'teacher', 'admin', 'superadmin'].includes(String(role).toLowerCase())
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

router.post('/create-admin', requireAuth, async (req, res) => {
  try {
    const { email, fullName } = req.body || {};
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required.' });
    }

    // Check admin count limit (max 5 admins)
    const { count: adminCount, error: countError } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: false })
      .eq('role', 'admin');

    if (countError) {
      console.error('Count error:', countError);
      return res.status(500).json({ success: false, error: countError.message });
    }

    console.log('Admin count:', adminCount);

    if ((adminCount || 0) >= 5) {
      return res.status(403).json({
        success: false,
        error: 'Maximum 5 admins allowed. Current: ' + (adminCount || 0) + '/5. Remove an admin first.'
      });
    }

    // Check if user already exists
    const { data: existing } = await supabase.auth.signInWithPassword({
      email,
      password: 'TemporaryAdminPass123!'
    });

    // If user doesn't exist, create them
    let user;
    if (existing.error) {
      const { data: newUser, error: createError } = await supabase.auth.signUp({
        email,
        password: 'TemporaryAdminPass123!',
        options: {
          data: {
            full_name: fullName || 'University Admin',
            role: 'admin',
            department: 'University Administration'
          }
        }
      });

      if (createError) {
        console.error('Create error:', createError);
        return res.status(500).json({ success: false, error: createError.message });
      }
      user = newUser;
    } else {
      user = existing.data.user;
    }

    // Ensure profile exists with admin role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .upsert({
        id: user.user.id,
        email: user.user.email,
        full_name: fullName || 'University Admin',
        role: 'admin',
        department: 'University Administration'
      })
      .select()
      .single();

    if (profileError) {
      console.error('Profile error:', profileError);
      return res.status(500).json({ success: false, error: profileError.message });
    }

    // Sign in the admin
    const { data: signIn, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password: 'TemporaryAdminPass123!'
    });

    if (signInError) {
      console.error('Sign in error:', signInError);
      return res.status(500).json({ success: false, error: signInError.message });
    }

    return res.json({
      success: true,
      user: signIn.user,
      session: signIn.session,
      profile,
      message: 'Admin account created and signed in successfully'
    });
  } catch (err) {
    console.error('Create admin error:', err);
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
      const authedClient = createClient(
        process.env.SUPABASE_URL || '',
        process.env.SUPABASE_ANON_KEY || '',
        { global: { headers: { Authorization: `Bearer ${data.session.access_token}` } } }
      );
      const { data: prof } = await authedClient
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
        full_name: req.user.user_metadata?.full_name || req.user.user_metadata?.name || req.user.email,
        role: req.user.user_metadata?.role || 'student',
        avatar_url: req.user.user_metadata?.avatar_url || req.user.user_metadata?.picture || null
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

// Generate invitation code for teacher (works for signed-in admins and Admin Portal preview sessions)
router.post('/invite-teacher', async (req, res) => {
  try {
    const {
      email,
      fullName,
      department = 'Computer Science',
      role = 'teacher',
      expiryHours = 1,
      assignedCourses = []
    } = req.body || {};

    const trimmedEmail = String(email || '').trim();
    const trimmedName = String(fullName || '').trim();

    if (!trimmedEmail || !trimmedName) {
      return res.status(400).json({ success: false, error: 'Email and full name are required.' });
    }

    // Validate expiry hours
    const parsedExpiryHours = Number(expiryHours);
    const validHours = [1, 5, 24];
    if (!validHours.includes(parsedExpiryHours)) {
      return res.status(400).json({ success: false, error: 'Invalid expiry hours. Must be 1, 5, or 24 hours.' });
    }

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + parsedExpiryHours);

    // Generate unique code
    let code;
    let attempts = 0;
    const maxAttempts = 10;
    do {
      code = generateInvitationCode();
      attempts++;
    } while (invitationCodes.has(code) && attempts < maxAttempts);

    if (attempts >= maxAttempts) {
      return res.status(500).json({ success: false, error: 'Unable to generate unique code. Please try again.' });
    }

    // Generate faculty ID from department
    const deptCode = getDepartmentCode(department);
    const nextNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const facultyId = `TCH-${deptCode}-${nextNum}`;

    // Store the invitation code
    storeInvitationCode(code, {
      email: trimmedEmail,
      fullName: trimmedName,
      department,
      role,
      facultyId,
      assignedCourses: Array.isArray(assignedCourses) ? assignedCourses : [],
      expiresAt
    });

    // Best-effort DB log when an authenticated admin session is present
    if (req.user && req.supabase) {
      try {
        await req.supabase
          .from('faculty_invitations')
          .insert({ email: trimmedEmail, department, invited_by: req.user.id });
      } catch {
        // Non-fatal: in-memory invite store remains authoritative for invitation codes
      }
    }

    // Get admin name from request user if authenticated
    const adminName = req.user?.user_metadata?.full_name || req.user?.email || 'Administrator';
    const frontendOrigin = String(
      process.env.FRONTEND_URL || req.headers.origin || 'http://localhost:5173'
    ).replace(/\/+$/, '');
    const signInUrl = `${frontendOrigin}/faculty-signin?email=${encodeURIComponent(trimmedEmail)}`;

    // Send invitation email
    const emailResult = await sendInvitationEmail({
      toEmail: trimmedEmail,
      fullName: trimmedName,
      department,
      designation: role,
      invitationCode: code,
      expiryHours: parsedExpiryHours,
      adminName,
      facultyId,
      assignedCourses: Array.isArray(assignedCourses) ? assignedCourses : [],
      signInUrl
    });

    res.json({
      success: true,
      code,
      expiresAt: expiresAt.toISOString(),
      facultyId,
      emailSent: emailResult.success,
      emailMessageId: emailResult.messageId || null,
      emailError: emailResult.error,
      message: emailResult.success
        ? `Invitation code (${code}) generated and sent to ${trimmedEmail}. Code expires in ${parsedExpiryHours === 1 ? '1 hour' : parsedExpiryHours === 5 ? '5 hours' : '1 day'}.`
        : `Invitation code generated (${code}). Email delivery failed (${emailResult.error}); share the code manually with ${trimmedEmail}.`
    });
  } catch (err) {
    console.error('Invite teacher error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Verify invitation code and sign in teacher
router.post('/verify-invite', async (req, res) => {
  try {
    const { email, code } = req.body || {};

    if (!email || !code) {
      return res.status(400).json({ success: false, error: 'Email and invitation code are required.' });
    }

    const verification = verifyInvitationCode(code, email);

    if (!verification.valid) {
      return res.status(400).json({ success: false, error: verification.error });
    }

    const invite = verification.code;
    const tempPassword = `AQInvite#${verification.normalizedCode}!`;
    let authUser = null;
    let authSession = null;

    // 1. Try signing in with existing temporary invite password or legacy TempPass123!
    for (const candidatePass of [tempPassword, 'TempPass123!']) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: invite.email,
        password: candidatePass
      });
      if (!error && data?.user) {
        authUser = data.user;
        authSession = data.session || null;
        break;
      }
    }

    // 2. If not yet provisioned in Supabase Auth, register the invited faculty account cleanly
    if (!authUser) {
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: invite.email,
        password: tempPassword,
        options: {
          data: {
            full_name: invite.fullName || invite.email.split('@')[0],
            role: invite.role || 'teacher',
            department: invite.department || 'Computer Science',
            faculty_id: invite.facultyId || ''
          }
        }
      });
      if (!signUpError && signUpData?.user) {
        authUser = signUpData.user;
        authSession = signUpData.session || null;
      }
    }

    // Mark code as used and persist across restarts
    invitationCodes.set(verification.normalizedCode, {
      ...invite,
      used: true,
      usedAt: new Date()
    });
    persistInvitationCodes();

    const facultyProfile = {
      email: invite.email,
      full_name: invite.fullName || invite.email.split('@')[0],
      role: invite.role || 'teacher',
      department: invite.department || 'Computer Science',
      faculty_id: invite.facultyId || '',
      assignedCourses: invite.assignedCourses || []
    };

    return res.json({
      success: true,
      verifiedInvite: true,
      user: authUser || {
        email: facultyProfile.email,
        user_metadata: facultyProfile
      },
      session: authSession,
      faculty: facultyProfile,
      message: 'Teacher signed in successfully with invitation code.'
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Revoke invitation code
router.post('/revoke-invite', async (req, res) => {
  try {
    const { code } = req.body || {};

    if (!code) {
      return res.status(400).json({ success: false, error: 'Invitation code is required.' });
    }

    const normalizedCode = String(code).trim().toUpperCase();
    const stored = invitationCodes.get(normalizedCode);
    if (!stored) {
      return res.status(404).json({ success: false, error: 'Invitation code not found.' });
    }

    // Send revocation email to the invited teacher
    const adminName = req.user?.user_metadata?.full_name || req.user?.email || 'Administrator';
    await sendInvitationRevokedEmail({
      toEmail: stored.email,
      adminName
    });

    invitationCodes.delete(normalizedCode);
    persistInvitationCodes();

    res.json({
      success: true,
      message: 'Invitation code revoked successfully.'
    });
  } catch (err) {
    console.error('Revoke invite error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Bulk import teachers from CSV
router.post('/bulk-import-teachers', async (req, res) => {
  try {
    const { teachers, expiryHours = 24, adminName } = req.body || {};

    if (!teachers || !Array.isArray(teachers) || teachers.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Teachers array is required with at least one teacher.'
      });
    }

    const validHours = [1, 5, 24];
    const parsedExpiryHours = Number(expiryHours);
    if (!validHours.includes(parsedExpiryHours)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid expiry hours. Must be 1, 5, or 24 hours.'
      });
    }

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + parsedExpiryHours);

    const results = [];
    const errors = [];
    let processed = 0;
    let skipped = 0;

    // Get department code mapping
    const getDepartmentCode = (dept) => {
      const deptMap = {
        'computer science': 'CS',
        'software engineering': 'SE',
        'electrical engineering': 'EE',
        'mechanical technology': 'MT',
        'civil technology': 'CT',
        'artificial intelligence': 'AI'
      };
      return deptMap[dept.toLowerCase()] || 'GN';
    };

    // Check existing teachers in database to avoid duplicates
    const existingEmails = new Set();
    try {
      const { data: existing } = await supabase.from('profiles').select('email');
      if (existing) existing.forEach(p => existingEmails.add(p.email.toLowerCase()));
    } catch { }

    // Also check in-memory invitation codes
    for (const [, data] of invitationCodes.entries()) {
      existingEmails.add(data.email.toLowerCase());
    }

    for (const teacher of teachers) {
      const email = String(teacher.email || '').trim().toLowerCase();
      const fullName = String(teacher.full_name || teacher.name || '').trim();
      const department = String(teacher.department || 'Computer Science').trim();
      const designation = String(teacher.designation || teacher.role || 'teacher').trim();
      const facultyId = String(teacher.faculty_id || teacher.facultyId || '').trim();
      const status = String(teacher.status || 'Active').trim();

      // Validate required fields
      if (!email || !fullName) {
        errors.push({ email, error: 'Email and full name are required' });
        skipped++;
        continue;
      }

      // Check for duplicates
      if (existingEmails.has(email)) {
        errors.push({ email, error: 'Teacher with this email already exists' });
        skipped++;
        continue;
      }

      // Generate unique invitation code
      let code;
      let attempts = 0;
      const maxAttempts = 10;
      do {
        code = generateInvitationCode();
        attempts++;
      } while (invitationCodes.has(code) && attempts < maxAttempts);

      if (attempts >= maxAttempts) {
        errors.push({ email, error: 'Unable to generate unique code' });
        skipped++;
        continue;
      }

      // Generate faculty ID
      const deptCode = getDepartmentCode(department);
      const deptTeacherCount = Array.from(invitationCodes.values()).filter(
        d => (d.department || '').toLowerCase() === department.toLowerCase()
      ).length + existingEmails.size + 1;
      const generatedFacultyId = facultyId || `TCH-${deptCode}-${String(deptTeacherCount).padStart(3, '0')}`;

      // Store invitation code
      const inviteData = {
        email,
        fullName,
        department,
        role: designation,
        facultyId: generatedFacultyId,
        assignedCourses: Array.isArray(teacher.assignedCourses) ? teacher.assignedCourses : [],
        expiresAt
      };

      storeInvitationCode(code, inviteData);

      // Log to database if admin authenticated
      if (req.user && req.supabase) {
        try {
          await req.supabase
            .from('faculty_invitations')
            .insert({ email, department, invited_by: req.user.id });
        } catch { }
      }

      // Send invitation email
      const adminNameStr = adminName || req.user?.user_metadata?.full_name || req.user?.email || 'Administrator';
      const frontendOrigin = String(
        process.env.FRONTEND_URL || req.headers.origin || 'http://localhost:5173'
      ).replace(/\/+$/, '');
      const signInUrl = `${frontendOrigin}/faculty-signin?email=${encodeURIComponent(email)}`;

      const emailResult = await sendInvitationEmail({
        toEmail: email,
        fullName,
        department,
        designation,
        invitationCode: code,
        expiryHours: parsedExpiryHours,
        adminName: adminNameStr,
        facultyId: generatedFacultyId,
        assignedCourses: inviteData.assignedCourses,
        signInUrl
      });

      existingEmails.add(email);

      results.push({
        email,
        fullName,
        department,
        designation,
        facultyId: generatedFacultyId,
        invitationCode: code,
        expiresAt: expiresAt.toISOString(),
        emailSent: emailResult.success,
        emailError: emailResult.error,
        emailMessageId: emailResult.messageId || null
      });
      processed++;
    }

    res.json({
      success: true,
      message: `Bulk import completed. ${processed} teacher(s) imported, ${skipped} skipped.`,
      imported: results,
      skipped: skipped,
      errors: errors
    });
  } catch (err) {
    console.error('Bulk import teachers error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

