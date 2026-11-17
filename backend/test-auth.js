const supabase = require('./supabase');

async function testConnection() {
    const { data, error } = await supabase.auth.signInAnonymously();

    if (error) {
        console.error('فشل الاتصال:', error.message);
        return;
    }

    console.log('تم الاتصال بنجاح!');
    console.log('Anonymous User ID:', data.user.id);
}

testConnection();