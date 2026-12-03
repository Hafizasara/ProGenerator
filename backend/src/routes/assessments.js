import { Router } from 'express';
import { generateAssessment, regenerateQuestion } from '../services/assessmentGenerator.js';

const router = Router();

const DAILY_COURSE_LIMIT = 3;
// In-memory store keyed by `${courseKey}:${YYYY-MM-DD}` (local time, resets at 12:00 AM)
const dailyCourseUsage = new Map();

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getNextMidnightIso(date = new Date()) {
  const next = new Date(date);
  next.setHours(24, 0, 0, 0);
  return next.toISOString();
}

function getCourseKey(body = {}, params = {}) {
  const raw = params.courseId || body.courseId || body.courseCode;
  return raw ? String(raw).trim().toUpperCase() : '';
}

async function getCourseUsageCount(req, courseKey, dateKey) {
  if (req?.supabase && req?.user) {
    try {
      const { data, error } = await req.supabase
        .from('course_daily_quotas')
        .select('used_count')
        .eq('course_key', courseKey)
        .eq('usage_date', dateKey)
        .maybeSingle();
      if (!error && data) {
        return Number(data.used_count) || 0;
      }
    } catch {
      // Fallback to in-memory store
    }
  }
  return dailyCourseUsage.get(`${courseKey}:${dateKey}`) || 0;
}

async function incrementCourseUsage(req, courseKey, dateKey) {
  // Prune stale entries from previous days
  for (const key of dailyCourseUsage.keys()) {
    if (!key.endsWith(`:${dateKey}`)) {
      dailyCourseUsage.delete(key);
    }
  }
  const mapKey = `${courseKey}:${dateKey}`;
  const current = await getCourseUsageCount(req, courseKey, dateKey);
  const nextCount = current + 1;
  dailyCourseUsage.set(mapKey, nextCount);

  if (req?.supabase && req?.user) {
    try {
      await req.supabase
        .from('course_daily_quotas')
        .upsert(
          { course_key: courseKey, usage_date: dateKey, used_count: nextCount, updated_at: new Date().toISOString() },
          { onConflict: 'course_key,usage_date' }
        );
    } catch {
      // Non-fatal fallback
    }
  }
  return nextCount;
}

/**
 * Middleware hook enforcing the 3-assessments-per-course-per-day quota (resets at 12:00 AM).
 */
export async function enforceDailyCourseQuota(req, res, next) {
  const courseKey = getCourseKey(req.body, req.params);
  if (!courseKey) {
    return res.status(400).json({
      success: false,
      error: 'courseId or courseCode is required to enforce daily generation quota.'
    });
  }

  const dateKey = getLocalDateKey();
  const used = await getCourseUsageCount(req, courseKey, dateKey);

  if (used >= DAILY_COURSE_LIMIT) {
    return res.status(429).json({
      success: false,
      code: 'DAILY_QUOTA_EXCEEDED',
      error: `Daily generation limit reached for ${courseKey} (${used}/${DAILY_COURSE_LIMIT}). Resets at 12:00 AM.`,
      quota: {
        courseKey,
        used,
        limit: DAILY_COURSE_LIMIT,
        remaining: 0,
        resetsAt: getNextMidnightIso()
      }
    });
  }

  req.quotaContext = { courseKey, dateKey, used };
  return next();
}

router.get('/quota/:courseId', async (req, res) => {
  const courseKey = getCourseKey({}, req.params);
  const dateKey = getLocalDateKey();
  const used = await getCourseUsageCount(req, courseKey, dateKey);

  res.json({
    success: true,
    quota: {
      courseKey,
      used,
      limit: DAILY_COURSE_LIMIT,
      remaining: Math.max(0, DAILY_COURSE_LIMIT - used),
      resetsAt: getNextMidnightIso()
    }
  });
});

router.post('/generate', enforceDailyCourseQuota, async (req, res) => {
  try {
    const result = await generateAssessment(req.body);
    const { courseKey, dateKey } = req.quotaContext;
    const updatedUsed = await incrementCourseUsage(req, courseKey, dateKey);

    res.json({
      success: true,
      assessment: result.data,
      routing: {
        initialModel: result.initialModel,
        modelUsed: result.modelUsed,
        attempts: result.attempts
      },
      quota: {
        courseKey,
        used: updatedUsed,
        limit: DAILY_COURSE_LIMIT,
        remaining: Math.max(0, DAILY_COURSE_LIMIT - updatedUsed),
        resetsAt: getNextMidnightIso()
      }
    });
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({
      success: false,
      error: err.message || 'Failed to generate assessment',
      attempts: err.attempts || []
    });
  }
});

router.post('/regenerate-question', async (req, res) => {
  try {
    const result = await regenerateQuestion(req.body);
    res.json({
      success: true,
      question: result.data,
      routing: {
        initialModel: result.initialModel,
        modelUsed: result.modelUsed,
        attempts: result.attempts
      }
    });
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({
      success: false,
      error: err.message || 'Failed to regenerate question',
      attempts: err.attempts || []
    });
  }
});

export default router;

