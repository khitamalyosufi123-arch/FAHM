const supabase = require('./supabase');

// جلب تقدم المتعلم في جميع الدروس
async function getLearnerProgress(learnerId) {
    if (!learnerId) {
        throw new Error('Learner ID is required');
    }

    const { data, error } = await supabase
        .from('lesson_progress')
        .select('lesson_id, is_completed, completed_at')
        .eq('learner_id', learnerId);

    if (error) {
        console.error('Error fetching learner progress:', error.message);
        return null;
    }

    return data;
}

// تسجيل إكمال درس
async function completeLesson(learnerId, lessonId) {
    if (!learnerId || !Number.isInteger(Number(lessonId)) || Number(lessonId) <= 0) {
        throw new Error('Invalid learner ID or lesson ID');
    }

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