
const { createClient } = require('@supabase/supabase-js');

async function getQuizHistory(accessToken) {
    if (!accessToken) {
        throw new Error('Authentication required');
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

    // التحقق من هوية المتعلم
    const { data: userData, error: userError } =
        await userSupabase.auth.getUser(accessToken);

    if (userError || !userData.user) {
        throw new Error('Invalid user session');
    }

    // جلب نتائج المتعلم الحالي فقط
    const { data, error } = await userSupabase
        .from('quiz_attempts')
        .select('id, quiz_id, score, correct_count, created_at')
        .eq('learner_id', userData.user.id)
        .order('created_at', { ascending: false })
        .limit(50);

    if (error) {
        console.error('Quiz history error:', error.message);
        throw new Error('Could not fetch quiz history');
    }

    return data;
}

module.exports = { getQuizHistory };
