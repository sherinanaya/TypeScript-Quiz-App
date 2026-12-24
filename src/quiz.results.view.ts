import type { Question, QuizResult } from "./quiz.type.js";
import { escapeHTML } from "./quiz.utils.js";

function reviewTemplate(question: Question, answer: string | undefined): string {
    return `
        <p>
            <strong>${escapeHTML(question.question)}</strong><br>
            Your Answer: ${escapeHTML(answer ?? "Not answered")}<br>
            Correct Answer: ${escapeHTML(question.correctAnswer)}
        </p>
    `;
}

export function renderResults(
    container: HTMLElement,
    questions: Question[],
    answers: (string | undefined)[],
    result: QuizResult
): void {
    const review = questions
        .map((question, index) => reviewTemplate(question, answers[index]))
        .join("");

    container.innerHTML = `
        <h2>Quiz Results</h2>
        <p>Total Score: ${result.correct}/${questions.length}</p>
        <p>Correct Answers: ${result.correct}</p>
        <p>Incorrect Answers: ${result.incorrect}</p>
        <h3>Answer Review</h3>
        ${review}
        <button type="button" data-action="restart">Restart Quiz</button>
    `;
}