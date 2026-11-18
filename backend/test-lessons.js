
const {
    getUnitsBySection,
    getLessonsByUnit
} = require('./lessons');

async function test() {
    try {
        console.log('--- اختبار أساسيات الكيمياء ---');

        const units = await getUnitsBySection('أساسيات الكيمياء');
        console.log('عدد الوحدات:', units.length);
        console.log('الوحدات:', units);

        if (units.length > 0) {
            const lessons = await getLessonsByUnit(units[0].id);

            console.log('عدد الدروس:', lessons.length);
            console.log('الدروس:', lessons);
        }

        console.log('--- انتهى الاختبار بنجاح ---');

    } catch (error) {
        console.error('حدث خطأ:', error.message);
    }
}

test();
