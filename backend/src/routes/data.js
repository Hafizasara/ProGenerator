import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

// ---------------------------------------------------------------------------
// COURSES
// ---------------------------------------------------------------------------
router.get('/courses', async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('courses')
      .select('*')
      .order('code', { ascending: true });

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, courses: data || [] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/courses', requireAuth, async (req, res) => {
  try {
    const { code, name, department = 'Computer Science', semester = 'Fall 2026' } = req.body || {};
    if (!code || !name) {
      return res.status(400).json({ success: false, error: 'Course code and name are required.' });
    }
    const { data, error } = await req.supabase
      .from('courses')
      .insert({
        code: String(code).trim().toUpperCase(),
        name: String(name).trim(),
        department: String(department).trim(),
        semester: String(semester).trim()
      })
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.status(201).json({ success: true, course: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/departments', requireAuth, async (req, res) => {
  try {
    const { code, name } = req.body || {};
    if (!code || !name) {
      return res.status(400).json({ success: false, error: 'Department code and name are required.' });
    }
    const { data, error } = await req.supabase
      .from('departments')
      .insert({ code: String(code).trim().toUpperCase(), name: String(name).trim() })
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.status(201).json({ success: true, department: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/programs', requireAuth, async (req, res) => {
  try {
    const { code, name, degree_level = 'BS' } = req.body || {};
    if (!code || !name) {
      return res.status(400).json({ success: false, error: 'Program code and name are required.' });
    }
    const { data, error } = await req.supabase
      .from('programs')
      .insert({ code: String(code).trim().toUpperCase(), name: String(name).trim(), degree_level })
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.status(201).json({ success: true, program: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// ASSESSMENTS (CRUD)
// ---------------------------------------------------------------------------
router.get('/assessments', requireAuth, async (req, res) => {
  try {
    const { status } = req.query;
    let query = req.supabase
      .from('assessments')
      .select('*')
      .order('created_at', { ascending: false });

    if (status) {
      query = query.in('status', String(status).split(','));
    }

    const { data, error } = await query;
    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, assessments: data || [] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/assessments', requireAuth, async (req, res) => {
  try {
    const body = req.body || {};
    const payload = {
      external_id: body.external_id || (body.id ? String(body.id) : null),
      course_code: body.courseCode || body.course_code || 'CS-401',
      course_name: body.courseName || body.course_name || 'Course Assessment',
      teacher_id: req.user.id,
      title: body.title || 'Untitled Assessment',
      type: body.type || 'Quiz',
      status: body.status || 'Live',
      questions_count: Number(body.questionsCount ?? body.questions_count ?? body.questions?.length ?? 0),
      total_marks: Number(body.totalMarks ?? body.total_marks ?? 0),
      duration_minutes: parseInt(body.duration ?? body.durationMinutes ?? body.duration_minutes ?? 30, 10) || 30,
      deadline: body.deadline || null,
      scheduled_at: body.scheduledAt || body.scheduled_at || null,
      questions: Array.isArray(body.questions) ? body.questions : [],
      metadata: body.metadata || {}
    };

    const { data, error } = await req.supabase
      .from('assessments')
      .insert(payload)
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });

    if (body.sendNotification && (payload.status === 'Live' || payload.status === 'Scheduled' || payload.status === 'Published')) {
      await req.supabase.from('notifications').insert({
        course_code: payload.course_code,
        icon: body.priority === 'Urgent' ? '🚨' : '📢',
        title: `[${String(body.priority || 'URGENT').toUpperCase()}] ${payload.status === 'Scheduled' ? 'Upcoming Assessment Scheduled' : 'New Assessment Published'}: ${payload.title}`,
        message: body.notificationMessage || `${payload.course_code} (${payload.course_name}) — Deadline: ${payload.deadline || 'TBD'}`,
        category: 'Quizzes',
        priority: body.priority || 'Urgent'
      });
    }

    return res.status(201).json({ success: true, assessment: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.patch('/assessments/:id', requireAuth, async (req, res) => {
  try {
    const updates = { ...req.body, updated_at: new Date().toISOString() };
    delete updates.id;
    const { data, error } = await req.supabase
      .from('assessments')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, assessment: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.delete('/assessments/:id', requireAuth, async (req, res) => {
  try {
    const { error } = await req.supabase
      .from('assessments')
      .delete()
      .eq('id', req.params.id);

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// SUBMISSIONS (Student Quiz Attempts + Auto-Grading)
// ---------------------------------------------------------------------------
router.get('/submissions', requireAuth, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('submissions')
      .select('*')
      .order('submitted_at', { ascending: false });

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, submissions: data || [] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/submissions', requireAuth, async (req, res) => {
  try {
    const {
      assessmentId,
      assessmentTitle = '',
      courseCode = '',
      answers = {},
      questions = [],
      totalMarks = 0
    } = req.body || {};

    let computedScore = 0;
    let computedTotal = Number(totalMarks) || 0;
    let hasOpenEnded = false;

    if (Array.isArray(questions) && questions.length > 0) {
      computedTotal = questions.reduce((sum, q) => sum + (Number(q.points) || 1), 0);
      questions.forEach((q, idx) => {
        const qKey = q.id ?? idx;
        const rawAns = answers[qKey] ?? answers[idx];
        let resolvedAns = rawAns;
        if (
          rawAns !== undefined &&
          rawAns !== null &&
          Array.isArray(q.options) &&
          typeof rawAns === 'number' &&
          q.options[rawAns] !== undefined
        ) {
          resolvedAns = q.options[rawAns];
        } else if (
          typeof rawAns === 'string' &&
          /^\d+$/.test(rawAns.trim()) &&
          Array.isArray(q.options) &&
          q.options[Number(rawAns.trim())] !== undefined
        ) {
          resolvedAns = q.options[Number(rawAns.trim())];
        }
        const userAns = String(resolvedAns ?? '').trim().toLowerCase();
        const correct = String(q.correctAnswer ?? q.correct_answer ?? '').trim().toLowerCase();
        const type = String(q.type || 'mcq').toLowerCase();
        if (type === 'short_answer' || type === 'coding') {
          hasOpenEnded = true;
        } else if (userAns && correct && (userAns === correct || String(rawAns ?? '').trim().toLowerCase() === correct)) {
          computedScore += Number(q.points) || 1;
        }
      });
    }

    const percentage = computedTotal > 0 ? Math.round((computedScore / computedTotal) * 10000) / 100 : null;
    const status = hasOpenEnded ? 'Under Review' : 'Graded';

    const payload = {
      assessment_id: typeof assessmentId === 'string' && assessmentId.includes('-') ? assessmentId : null,
      assessment_title: assessmentTitle,
      course_code: courseCode,
      student_id: req.user.id,
      answers,
      score: computedScore,
      total_marks: computedTotal,
      percentage,
      status,
      graded_at: status === 'Graded' ? new Date().toISOString() : null
    };

    const { data, error } = await req.supabase
      .from('submissions')
      .insert(payload)
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.status(201).json({ success: true, submission: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/submissions/:id/results', requireAuth, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('submissions')
      .select('*')
      .eq('id', req.params.id)
      .eq('student_id', req.user.id)
      .maybeSingle();

    if (error) return res.status(400).json({ success: false, error: error.message });
    if (!data) return res.status(404).json({ success: false, error: 'Submission not found' });

    // Build detailed result with question breakdown
    const submission = data;
    const questions = submission.metadata?.questions || [];

    const result = {
      submission: {
        id: submission.id,
        assessment_id: submission.assessment_id,
        assessment_title: submission.assessment_title,
        course_code: submission.course_code,
        submitted_at: submission.submitted_at,
        score: submission.score,
        total_marks: submission.total_marks,
        percentage: submission.percentage,
        status: submission.status,
        graded_at: submission.graded_at
      },
      gradingBreakdown: questions.map((q, idx) => ({
        item: `Question ${idx + 1}`,
        marks: `${submission.answers?.[q.id] !== undefined ? '1' : '0'} / ${q.points || 1}`,
        studentAnswer: q.options?.[submission.answers?.[q.id]] || submission.answers?.[q.id] || '—',
        correctAnswer: q.correctAnswer || q.correct_answer || '—',
        isCorrect: q.options?.[submission.answers?.[q.id]] === q.correctAnswer || submission.answers?.[q.id] === q.correctAnswer
      })),
      teacher: 'AI Auto-Grader',
      feedback: submission.percentage !== null ? 'AI-generated evaluation completed.' : 'Pending review'
    };

    return res.json({ success: true, result });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// QUESTION BANK
// ---------------------------------------------------------------------------
router.get('/question-bank', requireAuth, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('question_bank')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, questions: data || [] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/question-bank', requireAuth, async (req, res) => {
  try {
    const b = req.body || {};
    const { data, error } = await req.supabase
      .from('question_bank')
      .insert({
        teacher_id: req.user.id,
        course_code: b.courseCode || b.course_code || 'CS-401',
        topic: b.topic || '',
        type: b.type || 'mcq',
        bloom_level: b.bloomLevel || b.bloom_level || 'Understand',
        difficulty: b.difficulty || 'Medium',
        question: b.question || '',
        options: Array.isArray(b.options) ? b.options : [],
        correct_answer: b.correctAnswer || b.correct_answer || '',
        explanation: b.explanation || '',
        points: Number(b.points) || 1
      })
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.status(201).json({ success: true, question: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.delete('/question-bank/:id', requireAuth, async (req, res) => {
  try {
    const { error } = await req.supabase
      .from('question_bank')
      .delete()
      .eq('id', req.params.id);

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// NOTIFICATIONS & TEACHER SETTINGS
// ---------------------------------------------------------------------------
router.get('/notifications', requireAuth, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30);

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, notifications: data || [] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.patch('/notifications/:id/read', requireAuth, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, notification: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/settings', requireAuth, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('teacher_settings')
      .select('settings')
      .eq('teacher_id', req.user.id)
      .maybeSingle();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, settings: data?.settings || null });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.put('/settings', requireAuth, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('teacher_settings')
      .upsert({
        teacher_id: req.user.id,
        settings: req.body || {},
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.json({ success: true, settings: data.settings });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ---------------------------------------------------------------------------
// CONTACT INQUIRIES & FACULTY INVITATIONS & ADMIN OVERVIEW
// ---------------------------------------------------------------------------
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
    }
    const { error } = await req.supabase
      .from('contact_inquiries')
      .insert({ name: String(name).trim(), email: String(email).trim(), message: String(message).trim() });

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.status(201).json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/invitations', requireAuth, async (req, res) => {
  try {
    const { email, department = 'Computer Science' } = req.body || {};
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required.' });
    }
    const { data, error } = await req.supabase
      .from('faculty_invitations')
      .insert({ email: String(email).trim(), department, invited_by: req.user.id })
      .select()
      .single();

    if (error) return res.status(400).json({ success: false, error: error.message });
    return res.status(201).json({ success: true, invitation: data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/admin/overview', requireAuth, async (req, res) => {
  try {
    const [profilesRes, assessmentsRes, submissionsRes, coursesRes, deptsRes, programsRes, quotasRes] = await Promise.all([
      req.supabase.from('profiles').select('id, full_name, email, role, department', { count: 'exact' }),
      req.supabase.from('assessments').select('id, status, course_code, teacher_id, created_at', { count: 'exact' }),
      req.supabase.from('submissions').select('id, status, course_code, score, total_marks, percentage, submitted_at', { count: 'exact' }),
      req.supabase.from('courses').select('id, code, name, department, semester', { count: 'exact' }),
      req.supabase.from('departments').select('id, code, name', { count: 'exact' }),
      req.supabase.from('programs').select('id, code, name, degree_level', { count: 'exact' }),
      req.supabase.from('course_daily_quotas').select('course_key, usage_date, used_count')
    ]);

    const profiles = profilesRes.data || [];
    const assessments = assessmentsRes.data || [];
    const courses = coursesRes.data || [];
    const departments = deptsRes.error ? [] : (deptsRes.data || []);
    const programs = programsRes.error ? [] : (programsRes.data || []);
    const quotas = quotasRes.error ? [] : (quotasRes.data || []);

    const uniqueCourseDepts = new Set(courses.map(c => c.department).filter(Boolean));
    const totalTeachers = profiles.filter(p => p.role === 'teacher').length;
    const totalStudents = profiles.filter(p => p.role === 'student').length;
    const activeAssessments = assessments.filter(a => ['Live', 'Published', 'Scheduled'].includes(a.status)).length;
    const completedSubmissions = submissionsRes.count ?? submissionsRes.data?.length ?? 0;

    return res.json({
      success: true,
      counts: {
        users: profilesRes.count ?? profiles.length,
        assessments: assessmentsRes.count ?? assessments.length,
        activeAssessments,
        submissions: completedSubmissions,
        courses: coursesRes.count ?? courses.length,
        departments: departments.length || uniqueCourseDepts.size,
        programs: programs.length,
        teachers: totalTeachers,
        students: totalStudents
      },
      profiles,
      courses,
      departments,
      programs,
      assessments,
      submissions: submissionsRes.data || [],
      quotas
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

