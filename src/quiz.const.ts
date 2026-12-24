import type { Question } from "./quiz.type.js";

export const APP_ID = "app";

export const OPTIONS_PER_QUESTION = 4;

export const MESSAGES = {
    missingContainer: `Application container with ID '${APP_ID}' was not found.`,
    invalidData: "Error: Invalid quiz question data.",
    noQuestions: "No questions are available at the moment.",
    invalidOption: "Invalid option selected.",
    unanswered: "Please answer all questions before submitting. Unanswered:",
    renderFailed: "Something went wrong while displaying the quiz. Please restart the application."
};

export const QUESTIONS: Question[] = [
    {
        id: 1,
        question: "Which language is used for web styling?",
        options: ["HTML", "CSS", "Java", "Python"],
        correctAnswer: "CSS"
    },
    {
        id: 2,
        question: "Which keyword declares a variable in TypeScript?",
        options: ["let", "print", "display", "echo"],
        correctAnswer: "let"
    },
    {
        id: 3,
        question: "Which symbol is used for single line comment in JavaScript?",
        options: ["//", "##", "<!--", "**"],
        correctAnswer: "//"
    },
    {
        id: 4,
        question: "Which method adds an item to an array?",
        options: ["remove()", "push()", "delete()", "pop()"],
        correctAnswer: "push()"
    },
    {
        id: 5,
        question: "Which keyword is used to create a class?",
        options: ["function", "object", "class", "new"],
        correctAnswer: "class"
    }
];