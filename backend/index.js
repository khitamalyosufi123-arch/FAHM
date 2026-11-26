
require('dotenv').config();

const express = require('express');
const {
    getLearnerProgress,
    completeLesson
} = require('./progress');

const app = express();

app.use(express.json());
const {
    getUnitsBySection,
    getLessonsByUnit,
    getLessonContents,
    getLessonById
} = require('./lessons');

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
const {
    getQuizzes,
    getQuizQuestions
} = require('./quizzes');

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

// استخراج Access Token من الطلب
function getAccessToken(req) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return null;
    }

    return authorization.split(' ')[1];
}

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

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`FAHM Backend running on port ${PORT}`);
});
