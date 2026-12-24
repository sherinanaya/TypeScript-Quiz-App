export function calculateResult(questions, answers) {
    const correct = questions.filter((question, index) => answers[index] === question.correctAnswer).length;
    return {
        correct,
        incorrect: questions.length - correct
    };
}
