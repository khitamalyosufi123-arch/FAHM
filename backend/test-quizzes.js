
const {
    getQuizzes,
    getQuizQuestions
} = require('./quizzes');

async function testQuizzes() {
    console.log('--- Testing Quizzes ---');

    const quizzes = await getQuizzes();
    console.log('Quizzes:', quizzes);

    if (quizzes && quizzes.length > 0) {
        const quizId = quizzes[0].id;

        console.log('--- Testing Quiz Questions ---');
        const questions = await getQuizQuestions(quizId);
        console.log('Questions:', questions);
    } else {
        console.log('No quizzes found. Add a quiz first to test its questions.');
    }
}

testQuizzes().catch(console.error);
