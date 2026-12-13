import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_ANON_KEY in backend/.env');
  process.exit(1);
}

// All 16 tables defined in backend/supabase/schema.sql.
// Publicly readable tables return 200 to anon; RLS-protected tables without an
// anon SELECT grant return 401 (PostgreSQL 42501), which still proves the table
// exists in PostgREST's schema cache (a missing table returns 404 / PGRST205).
const TABLES = [
  'profiles',
  'courses',
  'enrollments',
  'assessments',
  'submissions',
  'question_bank',
  'notifications',
  'teacher_settings',
  'course_daily_quotas',
  'contact_inquiries',
  'faculty_invitations',
  'course_materials',
  'export_history',
  'audit_logs',
  'departments',
  'programs',
];

let missing = 0;

console.log(`Checking ${TABLES.length} Supabase tables on ${supabaseUrl}...\n`);

for (const table of TABLES) {
  const res = await fetch(`${supabaseUrl}/rest/v1/${table}?select=*&limit=1`, {
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      Prefer: 'count=exact',
    },
  });
  const bodyText = await res.text();
  let parsed = null;
  try {
    parsed = JSON.parse(bodyText);
  } catch {
    parsed = null;
  }

  if (res.ok) {
    const contentRange = res.headers.get('content-range') || '';
    const total = contentRange.includes('/') ? contentRange.split('/')[1] : '?';
    console.log(`  OK  ${table.padEnd(22)} (${res.status} public-read, rows=${total})`);
  } else if (res.status === 401 || parsed?.code === '42501') {
    console.log(`  OK  ${table.padEnd(22)} (401 exists, RLS/authenticated-only)`);
  } else if (res.status === 404 || parsed?.code === 'PGRST205') {
    missing++;
    console.error(`  ERR ${table.padEnd(22)} (404 missing from schema cache)`);
  } else {
    missing++;
    console.error(`  ERR ${table.padEnd(22)} (HTTP ${res.status}: ${bodyText})`);
  }
}

console.log(`\nSummary: ${TABLES.length - missing}/${TABLES.length} tables verified.`);
if (missing > 0) {
  process.exit(1);
}
