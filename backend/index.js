require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { chatWithAI } = require('./ai');
const createUserClient = require('./user-client');

const {
    getLearnerProgress,
    completeLesson
} = require('./progress');

const {
    getUnitsBySection,
    getLessonsByUnit,
    getLessonContents,
    getLessonById
} = require('./lessons');

const {
    getQuizzes,
    getQuizQuestions
} = require('./quizzes');

const {
    checkQuizAnswer
} = require('./quiz-answer');

const {
    saveQuizResult
} = require('./quiz-results');

const {
    getQuizHistory
} = require('./quiz-history');

const app = express();

app.use(cors({
    origin: [
        'http://localhost:8080',
        'https://fahm.khitamalyosufi123.workers.dev'
    ]
}));

app.use(express.json({ limit: '10kb' }));

// الحد الأقصى لطول سؤال المساعد
const MAX_MESSAGE_LENGTH = 2000;

// إعدادات حماية مساعد فَهْم
const AI_RATE_LIMIT = 10;
const AI_RATE_WINDOW = 60 * 1000;

// تخزين مؤقت لعدد طلبات كل طالب
const aiRequestLog = new Map();

// التحقق من عدد طلبات الطالب خلال آخر دقيقة
function checkAIRateLimit(learnerId) {
    const now = Date.now();

    // استرجاع الطلبات السابقة للطالب
    const previousRequests = aiRequestLog.get(learnerId) || [];

    // الاحتفاظ بالطلبات التي لم يمض عليها 60 ثانية
    const recentRequests = previousRequests.filter(
        timestamp => now - timestamp < AI_RATE_WINDOW
    );

    // إذا وصل الطالب إلى الحد المسموح
    if (recentRequests.length >= AI_RATE_LIMIT) {
        const remainingTime = Math.ceil(
            (AI_RATE_WINDOW - (now - recentRequests[0])) / 1000
        );

        aiRequestLog.set(learnerId, recentRequests);

        return {
            allowed: false,
            retryAfterSeconds: Math.max(1, remainingTime)
        };
    }

    // تسجيل الطلب الجديد
    recentRequests.push(now);
    aiRequestLog.set(learnerId, recentRequests);

    return {
        allowed: true,
        retryAfterSeconds: 0
    };
}

// استخراج Access Token من الطلب
function getAccessToken(req) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return null;
    }

    return authorization.slice(7).trim() || null;
}

// التحقق من صلاحية جلسة المتعلم
async function verifyUserSession(accessToken) {
    const supabase = createUserClient(accessToken);

    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error || !data.user) {
        throw new Error('Invalid or expired user session');
    }

    return data.user;
}

// جلب وحدات قسم محدد
app.get('/api/units', async (req, res) => {
    try {
        const { section } = req.query;

        if (!section) {
            return res.status(400).json({
                error: 'Section is required'
            });
        }

        const units = await getUnitsBySection(section);

        if (units === null) {
            return res.status(500).json({
                error: 'Could not fetch units'
            });
        }

        res.json(units);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// جلب دروس وحدة محددة
app.get('/api/units/:unitId/lessons', async (req, res) => {
    try {
        const lessons = await getLessonsByUnit(req.params.unitId);
        res.json(lessons);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// جلب محتويات درس محدد
app.get('/api/lessons/:lessonId/contents', async (req, res) => {
    try {
        const contents = await getLessonContents(req.params.lessonId);
        res.json(contents);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// جلب تفاصيل درس كاملة
app.get('/api/lessons/:lessonId', async (req, res) => {
    try {
        const lesson = await getLessonById(req.params.lessonId);

        if (lesson === null) {
            return res.status(404).json({
                error: 'Lesson not found'
            });
        }

        res.json(lesson);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// جلب قائمة الاختبارات
app.get('/api/quizzes', async (req, res) => {
    try {
        const quizzes = await getQuizzes();

        if (quizzes === null) {
            return res.status(500).json({
                error: 'Could not fetch quizzes'
            });
        }

        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// جلب أسئلة اختبار محدد
app.get('/api/quizzes/:quizId/questions', async (req, res) => {
    try {
        const questions = await getQuizQuestions(req.params.quizId);

        if (questions === null) {
            return res.status(500).json({
                error: 'Could not fetch quiz questions'
            });
        }

        res.json(questions);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// تصحيح إجابة الطالب
app.post('/api/quizzes/check-answer', async (req, res) => {
    try {
        const accessToken = getAccessToken(req);

        if (!accessToken) {
            return res.status(401).json({
                error: 'Authentication required'
            });
        }

        const { questionId, selectedAnswer } = req.body;

        const result = await checkQuizAnswer(
            accessToken,
            questionId,
            selectedAnswer
        );

        res.json(result);
    } catch (error) {
        console.error('Check answer error:', error.message);

        res.status(400).json({
            error: error.message
        });
    }
});

// جلب سجل اختبارات المتعلم
app.get('/api/quizzes/history', async (req, res) => {
    try {
        const accessToken = getAccessToken(req);

        if (!accessToken) {
            return res.status(401).json({
                error: 'Authentication required'
            });
        }

        const history = await getQuizHistory(accessToken);

        res.json(history);
    } catch (error) {
        console.error('Quiz history error:', error.message);

        res.status(400).json({
            error: error.message
        });
    }
});

// حفظ نتيجة الاختبار
app.post('/api/quizzes/save-result', async (req, res) => {
    try {
        const accessToken = getAccessToken(req);

        if (!accessToken) {
            return res.status(401).json({
                error: 'Authentication required'
            });
        }

        const { quizId, score, correctCount } = req.body;

        const result = await saveQuizResult(
            accessToken,
            quizId,
            score,
            correctCount
        );

        res.status(201).json({
            message: 'Quiz result saved successfully',
            result
        });
    } catch (error) {
        console.error('Save quiz result error:', error.message);

        res.status(400).json({
            error: error.message
        });
    }
});

// جلب تقدم المتعلم
app.get('/api/progress', async (req, res) => {
    try {
        const accessToken = getAccessToken(req);

        if (!accessToken) {
            return res.status(401).json({
                error: 'Authentication required'
            });
        }

        const progress = await getLearnerProgress(accessToken);

        if (progress === null) {
            return res.status(500).json({
                error: 'Could not fetch progress'
            });
        }

        res.json(progress);
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
});

// تسجيل إكمال درس
app.post('/api/progress/:lessonId', async (req, res) => {
    try {
        const accessToken = getAccessToken(req);

        if (!accessToken) {
            return res.status(401).json({
                error: 'Authentication required'
            });
        }

        const result = await completeLesson(
            accessToken,
            req.params.lessonId
        );

        if (result === null) {
            return res.status(500).json({
                error: 'Could not complete lesson'
            });
        }

        res.json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// إرسال سؤال إلى مساعد فَهْم الذكي
app.post('/api/ai/chat', async (req, res) => {
    try {
        // التحقق من وجود السؤال وصحته
        const { message } = req.body || {};

        if (typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                error: 'Message is required'
            });
        }

        // التحقق من طول السؤال
        if (message.trim().length > MAX_MESSAGE_LENGTH) {
            return res.status(400).json({
                error: 'Message is too long'
            });
        }

        // التحقق من وجود رمز الدخول
        const accessToken = getAccessToken(req);

        if (!accessToken) {
            return res.status(401).json({
                error: 'Authentication required'
            });
        }

        // التحقق من صلاحية جلسة الطالب
        let user;

        try {
            user = await verifyUserSession(accessToken);
        } catch (authError) {
            return res.status(401).json({
                error: 'Invalid or expired user session'
            });
        }

        // تطبيق حد الاستخدام لكل طالب
        const rateLimit = checkAIRateLimit(user.id);

        if (!rateLimit.allowed) {
            res.set(
                'Retry-After',
                String(rateLimit.retryAfterSeconds)
            );

            return res.status(429).json({
                error: 'لقد وصلت إلى الحد المسموح من الأسئلة خلال دقيقة واحدة. انتظر قليلًا ثم حاول مجددًا.',
                retryAfterSeconds: rateLimit.retryAfterSeconds
            });
        }

        // إرسال السؤال إلى الذكاء الاصطناعي
        const answer = await chatWithAI(message);

        return res.json({
            answer
        });

    } catch (error) {
        console.error('AI chat error:', error.message);

        if (
            error.message === 'Message is too long' ||
            error.message ===
            'Please remove personal contact information from your message'
        ) {
            return res.status(400).json({
                error: error.message
            });
        }

        if (
            error.message === 'GROQ_API_KEY is not configured' ||
            error.message === 'GROQ_MODEL is not configured'
        ) {
            return res.status(503).json({
                error: 'AI service is not configured yet'
            });
        }

        return res.status(502).json({
            error: 'Could not get an AI response. Please try again.'
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`FAHM Backend running on port ${PORT}`);
});
