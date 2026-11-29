const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const files = fs.readdirSync(__dirname)
    .filter(file => file.endsWith('.js') && file !== 'check.js');

let hasErrors = false;

console.log('بدء فحص ملفات JavaScript...\n');

for (const file of files) {
    const filePath = path.join(__dirname, file);

    const result = spawnSync(
        process.execPath,
        ['--check', filePath],
        { encoding: 'utf8' }
    );

    if (result.status === 0) {
        console.log('✓ سليم:', file);
    } else {
        hasErrors = true;
        console.log('✗ خطأ في:', file);
        console.log(result.stderr);
    }
}

console.log('\nانتهى الفحص.');

if (hasErrors) {
    process.exitCode = 1;
} else {
    console.log('جميع الملفات سليمة من أخطاء الصياغة.');
}
