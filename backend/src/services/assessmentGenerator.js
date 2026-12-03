import { GoogleGenAI, Type } from '@google/genai';

export const FAST_MODEL = 'gemini-3.5-flash-lite';
export const HIGH_ACCURACY_MODEL = 'gemini-4-hydrogen';
export const FALLBACK_CHAIN = [
  'gemini-4-hydrogen',
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash'
];

const HIGH_BLOOM_LEVELS = new Set(['analyze', 'evaluate', 'create']);
const DEFAULT_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS) || 45000;

let cachedClient = null;
let cachedApiKey = null;

function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    const err = new Error('GEMINI_API_KEY is not configured in backend/.env');
    err.status = 500;
    throw err;
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({ apiKey });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

/**
 * Select the initial Gemini model based on task complexity.
 * - Single-question regeneration or standard quizzes -> gemini-3.5-flash-lite
 * - Uploaded syllabus/lecture files OR high-level Bloom's (Analyze, Evaluate, Create) -> gemini-4-hydrogen
 */
export function selectInitialModel({
  isRegenerate = false,
  preferredModel = 'auto',
  files = [],
  syllabusText = '',
  lectureContent = '',
  bloomLevels = [],
  bloomDistribution = null,
  difficulty = '',
  difficultyDistribution = null
} = {}) {
  if (isRegenerate) {
    return FAST_MODEL;
  }

  if (preferredModel && preferredModel !== 'auto' && FALLBACK_CHAIN.includes(preferredModel)) {
    return preferredModel;
  }

  const hasFiles =
    (Array.isArray(files) && files.length > 0) ||
    Boolean(String(syllabusText || '').trim()) ||
    Boolean(String(lectureContent || '').trim());

  const normalizedBlooms = (Array.isArray(bloomLevels) ? bloomLevels : [bloomLevels])
    .filter(Boolean)
    .map(level => String(level).trim().toLowerCase());

  const highBloomWeight = bloomDistribution
    ? (Number(bloomDistribution.analyze) || 0) +
      (Number(bloomDistribution.evaluate) || 0) +
      (Number(bloomDistribution.create) || 0)
    : 0;

  const hasHighBlooms =
    normalizedBlooms.some(level => HIGH_BLOOM_LEVELS.has(level)) ||
    highBloomWeight > 0;

  const isHighDifficulty =
    String(difficulty || '').toLowerCase() === 'hard' ||
    (difficultyDistribution && (Number(difficultyDistribution.hard) || 0) >= 40);

  if (hasFiles || hasHighBlooms || isHighDifficulty) {
    return HIGH_ACCURACY_MODEL;
  }

  return FAST_MODEL;
}

export function buildModelAttemptOrder(initialModel) {
  return [initialModel, ...FALLBACK_CHAIN.filter(model => model !== initialModel)];
}

export function isRetryableGeminiError(err) {
  if (!err) return false;
  const status = Number(err.status ?? err.statusCode ?? err?.response?.status ?? err.code);
  if (status === 429 || status === 503) return true;
  if (err.name === 'AbortError' || err.name === 'TimeoutError') return true;

  const msg = String(err.message || '').toLowerCase();
  return (
    msg.includes('429') ||
    msg.includes('503') ||
    msg.includes('rate limit') ||
    msg.includes('quota') ||
    msg.includes('resource_exhausted') ||
    msg.includes('unavailable') ||
    msg.includes('timeout') ||
    msg.includes('timed out') ||
    msg.includes('etimedout')
  );
}

const QUESTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    type: { type: Type.STRING, description: 'mcq, short_answer, true_false, or coding' },
    bloomLevel: { type: Type.STRING, description: 'Remember, Understand, Apply, Analyze, Evaluate, or Create' },
    difficulty: { type: Type.STRING, description: 'Easy, Medium, or Hard' },
    question: { type: Type.STRING },
    options: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Answer choices for MCQ or True/False; empty array for open-ended questions'
    },
    correctAnswer: { type: Type.STRING },
    explanation: { type: Type.STRING },
    points: { type: Type.INTEGER }
  },
  required: ['type', 'bloomLevel', 'difficulty', 'question', 'options', 'correctAnswer', 'explanation', 'points']
};

const ASSESSMENT_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    courseCode: { type: Type.STRING },
    summary: { type: Type.STRING },
    questions: {
      type: Type.ARRAY,
      items: QUESTION_SCHEMA
    }
  },
  required: ['title', 'courseCode', 'questions']
};

async function callGeminiWithTimeout(ai, { model, contents, systemInstruction, responseSchema, timeoutMs }) {
  const controller = new AbortController();
  let timerId;

  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => {
      controller.abort();
      const timeoutErr = new Error(`Gemini request timed out after ${timeoutMs}ms on model ${model}`);
      timeoutErr.name = 'TimeoutError';
      timeoutErr.status = 504;
      reject(timeoutErr);
    }, timeoutMs);
  });

  try {
    // Do NOT pass legacy temperature, topP, or topK parameters (causes 400 errors on Gemini 3.5+ models).
    const requestPromise = ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema,
        abortSignal: controller.signal
      }
    });

    const response = await Promise.race([requestPromise, timeoutPromise]);
    const rawText = typeof response?.text === 'function' ? response.text() : response?.text;
    if (!rawText) {
      throw new Error(`Empty response returned by model ${model}`);
    }
    return JSON.parse(rawText);
  } finally {
    clearTimeout(timerId);
  }
}

async function generateWithFallback({ initialModel, contents, systemInstruction, responseSchema, timeoutMs = DEFAULT_TIMEOUT_MS }) {
  const ai = getGenAIClient();
  const attemptOrder = buildModelAttemptOrder(initialModel);
  const attempts = [];

  for (const model of attemptOrder) {
    try {
      const data = await callGeminiWithTimeout(ai, {
        model,
        contents,
        systemInstruction,
        responseSchema,
        timeoutMs
      });
      return {
        data,
        modelUsed: model,
        initialModel,
        attempts: [...attempts, { model, status: 'ok' }]
      };
    } catch (err) {
      attempts.push({
        model,
        status: 'failed',
        error: err.message
      });

      if (!isRetryableGeminiError(err)) {
        err.attempts = attempts;
        throw err;
      }
    }
  }

  const exhaustedErr = new Error(
    `All Gemini fallback models failed (${attemptOrder.join(' -> ')}). Last error: ${attempts[attempts.length - 1]?.error || 'unknown'}`
  );
  exhaustedErr.status = 503;
  exhaustedErr.attempts = attempts;
  throw exhaustedErr;
}

export async function generateAssessment(payload = {}) {
  const {
    courseCode = 'CS-101',
    courseName = 'Course Assessment',
    topic = '',
    questionCount = 10,
    questionTypes = ['mcq'],
    difficulty = 'Medium',
    difficultyDistribution = null,
    bloomLevels = ['Understand', 'Apply'],
    bloomDistribution = null,
    preferredModel = 'auto',
    customInstructions = '',
    files = [],
    syllabusText = '',
    lectureContent = ''
  } = payload;

  const initialModel = selectInitialModel({
    isRegenerate: false,
    preferredModel,
    files,
    syllabusText,
    lectureContent,
    bloomLevels,
    bloomDistribution,
    difficulty,
    difficultyDistribution
  });

  const systemInstruction =
    'You are an expert university assessment author for AutoQuiz Pro (PTUT). ' +
    'Generate accurate, unambiguous, academically rigorous quiz questions aligned with the requested difficulty mix, Bloom\'s Taxonomy distribution, and course context. ' +
    'Always return valid JSON matching the provided schema.';

  const fileSections = Array.isArray(files) && files.length > 0
    ? files.map((f, idx) => `--- File ${idx + 1}: ${f.name || 'material'} ---\n${f.content || f.text || ''}`).join('\n\n')
    : '';

  const diffDistText = difficultyDistribution
    ? `Difficulty Distribution: Easy ${difficultyDistribution.easy ?? 30}%, Medium ${difficultyDistribution.medium ?? 50}%, Hard ${difficultyDistribution.hard ?? 20}%`
    : `Difficulty: ${difficulty}`;

  const bloomDistText = bloomDistribution
    ? `Bloom's Distribution: Remember ${bloomDistribution.remember ?? 0}%, Understand ${bloomDistribution.understand ?? 0}%, Apply ${bloomDistribution.apply ?? 0}%, Analyze ${bloomDistribution.analyze ?? 0}%, Evaluate ${bloomDistribution.evaluate ?? 0}%, Create ${bloomDistribution.create ?? 0}%`
    : `Bloom's Taxonomy Levels: ${Array.isArray(bloomLevels) ? bloomLevels.join(', ') : bloomLevels}`;

  const contextParts = [
    `Course: ${courseCode} - ${courseName}`,
    topic ? `Topic / Focus: ${topic}` : '',
    `Number of Questions: ${questionCount}`,
    `Question Types: ${Array.isArray(questionTypes) ? questionTypes.join(', ') : questionTypes}`,
    diffDistText,
    bloomDistText,
    customInstructions ? `Instructor Instructions: ${customInstructions}` : '',
    syllabusText ? `Syllabus Content:\n${syllabusText}` : '',
    lectureContent ? `Lecture Notes:\n${lectureContent}` : '',
    fileSections ? `Uploaded Course Materials:\n${fileSections}` : ''
  ].filter(Boolean);

  return generateWithFallback({
    initialModel,
    contents: contextParts.join('\n\n'),
    systemInstruction,
    responseSchema: ASSESSMENT_RESPONSE_SCHEMA
  });
}

export async function regenerateQuestion(payload = {}) {
  const {
    courseCode = 'CS-101',
    topic = '',
    existingQuestion = {},
    bloomLevel = existingQuestion.bloomLevel || 'Apply',
    difficulty = existingQuestion.difficulty || 'Medium',
    questionType = existingQuestion.type || 'mcq',
    instructions = ''
  } = payload;

  const initialModel = selectInitialModel({ isRegenerate: true });

  const systemInstruction =
    'You are an expert university assessment author for AutoQuiz Pro (PTUT). ' +
    'Regenerate a single distinct, high-quality replacement question that differs from the previous question while matching the requested type, difficulty, and Bloom\'s level. ' +
    'Return valid JSON matching the provided schema.';

  const prompt = [
    `Course: ${courseCode}`,
    topic ? `Topic: ${topic}` : '',
    `Question Type: ${questionType}`,
    `Difficulty: ${difficulty}`,
    `Bloom's Level: ${bloomLevel}`,
    existingQuestion?.question ? `Previous Question to Replace: ${existingQuestion.question}` : '',
    instructions ? `Instructor Notes: ${instructions}` : ''
  ].filter(Boolean).join('\n');

  return generateWithFallback({
    initialModel,
    contents: prompt,
    systemInstruction,
    responseSchema: QUESTION_SCHEMA
  });
}

