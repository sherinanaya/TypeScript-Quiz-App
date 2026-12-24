import { OPTIONS_PER_QUESTION } from "./quiz.const.js";
function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
}
function hasDuplicates(values) {
    return new Set(values).size !== values.length;
}
function isQuestion(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const { id, question, options, correctAnswer } = value;
    return (Number.isInteger(id) &&
        isNonEmptyString(question) &&
        Array.isArray(options) &&
        options.length === OPTIONS_PER_QUESTION &&
        options.every(isNonEmptyString) &&
        !hasDuplicates(options) &&
        isNonEmptyString(correctAnswer) &&
        options.includes(correctAnswer));
}
export function validateQuestions(data) {
    return (Array.isArray(data) &&
        data.every(isQuestion) &&
        !hasDuplicates(data.map(question => question.id)));
}
export function getUnansweredNumbers(questions, answers) {
    return questions.flatMap((question, index) => {
        const answer = answers[index];
        const isAnswered = answer !== undefined && question.options.includes(answer);
        return isAnswered ? [] : [index + 1];
    });
}
