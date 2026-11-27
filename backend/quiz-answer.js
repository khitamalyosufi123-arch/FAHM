
const { createClient } = require('@supabase/supabase-js');

async function checkQuizAnswer(accessToken, questionId, selectedAnswer) {
    if (!accessToken) {
        throw new Error('Authentication required');
    }

    if (!Number.isInteger(Number(questionId)) || Number(questionId) <= 0) {
        throw new Error('Invalid question ID');
    }

    if (typeof selectedAnswer !== 'string' || !selectedAnswer.trim()) {
        throw new Error('Selected answer is required');
    }

    // إنشاء اتصال يحمل هوية المستخدم الحالي
    const userSupabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_PUBLISHABLE_KEY,
        {
            global: {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        }
    );

    const { data, error } = await userSupabase.rpc(
        'check_quiz_answer',
        {
            p_question_id: Number(questionId),
            p_selected_answer: selectedAnswer.trim()
        }
    );

    if (error) {
        console.error('Answer checking error:', error.message);
        throw new Error('Could not check quiz answer');
    }

    return data[0];
}

module.exports = { checkQuizAnswer };
