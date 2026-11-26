
const supabase = require('./supabase');

// تسجيل الدخول كمستخدم مجهول
async function signInAnonymously() {
    const { data, error } = await supabase.auth.signInAnonymously();

    if (error) {
        console.error('Authentication error:', error.message);
        return null;
    }

    return {
        learnerId: data.user.id,
        accessToken: data.session.access_token
    };
}

module.exports = {
    signInAnonymously
};
