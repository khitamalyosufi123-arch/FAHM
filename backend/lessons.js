
const supabase = require('./supabase');

async function getLessonsByUnit(unitId) {
    if (!Number.isInteger(Number(unitId)) || Number(unitId) <= 0) {
        throw new Error('رقم الوحدة غير صحيح');
    }

    const { data, error } = await supabase
        .from('lessons')
        .select(`
            id,
            title,
            description,
            objectives,
            video_url,
            summary_url,
            sort_order,
            unit_id
        `)
        .eq('unit_id', Number(unitId))
        .order('sort_order', { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}
async function getUnitsBySection(section) {
    const { data, error } = await supabase
        .from('units')
        .select('id, title, section, description, sort_order')
        .eq('section', section)
        .order('sort_order', { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}
async function getLessonContents(lessonId) {
    if (!Number.isInteger(Number(lessonId)) || Number(lessonId) <= 0) {
        throw new Error('رقم الدرس غير صحيح');
    }

    const { data, error } = await supabase
        .from('lesson_contents')
        .select(`
            id,
            lesson_id,
            content_type,
            title,
            content,
            media_url,
            sort_order
        `)
        .eq('lesson_id', Number(lessonId))
        .order('sort_order', { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}
module.exports = {
    getLessonsByUnit,
    getUnitsBySection,
    getLessonContents
};