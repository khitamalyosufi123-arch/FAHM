
require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');
const { getLearnerProgress, completeLesson } = require('./progress');

async function testProgress() {
    try {
        const supabase = createClient(
            process.env.SUPABASE_URL,
            process.env.SUPABASE_PUBLISHABLE_KEY
        );

        // إنشاء جلسة متعلم مجهولة للاختبار
        const { data, error } = await supabase.auth.signInAnonymously();

        if (error) throw error;
        if (!data.session) throw new Error('No session created');

        const accessToken = data.session.access_token;

        console.log('Anonymous learner session created.');

        // جلب تقدم المتعلم قبل إكمال الدرس
        const before = await getLearnerProgress(accessToken);

        if (before === null) {
            throw new Error('Could not fetch progress before test');
        }

        console.log('Progress before:', before);

        // إكمال الدرس رقم 1 للاختبار
        const completed = await completeLesson(accessToken, 1);

        if (completed === null) {
            throw new Error('Could not complete lesson');
        }

        console.log('Lesson completed:', completed);

        // جلب التقدم بعد الإكمال
        const after = await getLearnerProgress(accessToken);

        if (after === null) {
            throw new Error('Could not fetch progress after test');
        }

        console.log('Progress after:', after);

        const lesson = after.find(
            item => Number(item.lesson_id) === 1
        );

        if (!lesson || lesson.is_completed !== true) {
            throw new Error('Progress verification failed');
        }

        console.log('SUCCESS: Lesson progress test passed.');

        await supabase.auth.signOut();

    } catch (error) {
        console.error('TEST FAILED:', error.message);
        process.exitCode = 1;
    }
}

testProgress();
