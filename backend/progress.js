
const createUserClient = require('./user-client');

// التحقق من هوية المتعلم باستخدام Access Token
async function getAuthenticatedClient(accessToken) {
    const supabase = createUserClient(accessToken);

    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error || !data.user) {
        throw new Error('Invalid or expired user session');
    }

    return {
        supabase,
        learnerId: data.user.id
    };
}

// جلب تقدم المتعلم
async function getLearnerProgress(accessToken) {
    const { supabase, learnerId } =
        await getAuthenticatedClient(accessToken);

    const { data, error } = await supabase
        .from('lesson_progress')
        .select('lesson_id, is_completed, completed_at')
        .eq('learner_id', learnerId);

    if (error) {
        console.error('Error fetching progress:', error.message);
        return null;
    }

    return data;
}

// تسجيل إكمال درس
async function completeLesson(accessToken, lessonId) {
    if (!Number.isInteger(Number(lessonId)) || Number(lessonId) <= 0) {
        throw new Error('Invalid lesson ID');
    }

    const { supabase, learnerId } =
        await getAuthenticatedClient(accessToken);

    const { data, error } = await supabase
        .from('lesson_progress')
        .upsert(
            {
                learner_id: learnerId,
                lesson_id: Number(lessonId),
                is_completed: true,
                completed_at: new Date().toISOString()
            },
            { onConflict: 'learner_id,lesson_id' }
        )
        .select();

    if (error) {
        console.error('Error completing lesson:', error.message);
        return null;
    }

    return data;
}

module.exports = {
    getLearnerProgress,
    completeLesson
};
