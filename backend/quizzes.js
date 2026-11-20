
const supabase = require('./supabase');

// جلب قائمة الاختبارات
async function getQuizzes() {
    const { data, error } = await supabase
        .from('quizzes')
        .select('id, title, description, difficulty');

    if (error) {
        console.error('Error fetching quizzes:', error.message);
        return null;
    }

    return data;
}

// جلب أسئلة اختبار محدد
async function getQuizQuestions(quizId) {
    if (!Number.isInteger(Number(quizId)) || Number(quizId) <= 0) {
        throw new Error('Invalid quiz ID');
    }

    const { data, error } = await supabase
        .from('quiz_questions')
        .select(`
            sort_order,
            questions (
                id,
                lesson_id,
                question_text,
                options,
                explanation,
                difficulty
            )
        `)
        .eq('quiz_id', quizId)
        .order('sort_order', { ascending: true });

    if (error) {
        console.error('Error fetching quiz questions:', error.message);
        return null;
    }

    return data;
}

module.exports = {
    getQuizzes,
    getQuizQuestions
};
