import type { Question, QuizResult } from "./quiz.type.js";

export function calculateResult(
    questions: Question[],
    answers: (string | undefined)[]
): QuizResult {
    const correct = questions.filter(
        (question, index) => answers[index] === question.correctAnswer
    ).length;

    return {
        correct,
        incorrect: questions.length - correct
    };
}