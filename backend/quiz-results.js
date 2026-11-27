
const { createClient } = require('@supabase/supabase-js');

async function saveQuizResult(accessToken, quizId, score, correctCount) {
    if (!accessToken) {
        throw new Error('Authentication required');
    }

    if (!Number.isInteger(Number(quizId)) || Number(quizId) <= 0) {
        throw new Error('Invalid quiz ID');
    }

    if (!Number.isFinite(Number(score)) || Number(score) < 0) {
        throw new Error('Invalid score');
    }

    if (!Number.isInteger(Number(correctCount)) || Number(correctCount) < 0) {
        throw new Error('Invalid correct count');
    }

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

    const { data: userData, error: userError } =
        await userSupabase.auth.getUser(accessToken);

    if (userError || !userData.user) {
        throw new Error('Invalid user session');
    }

    const { data, error } = await userSupabase
        .from('quiz_attempts')
        .insert({
            learner_id: userData.user.id,
            quiz_id: Number(quizId),
            score: Number(score),
            correct_count: Number(correctCount)
        })
        .select()
        .single();

    if (error) {
        console.error('Save quiz result error:', error.message);
        throw new Error('Could not save quiz result');
    }

    return data;
}

module.exports = { saveQuizResult };
