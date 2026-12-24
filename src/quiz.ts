
// 1. Define the structure of a question
interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: string;
}

// 2. Define the structure of quiz results
interface QuizResult {
    score: number;
    correct: number;
    incorrect: number;
}

// 3. Store the quiz questions
const questions: Question[] = [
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
        question: "Which symbol is used for comments in JavaScript?",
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

// 4. Store quiz progress
let currentIndex: number = 0;

let selectedAnswers: (string | undefined)[] =
    questions.map(() => undefined);

let submitted: boolean = false;

// 5. Safely access the application container
const app = document.getElementById("app");

// Display a meaningful error if the app container is missing
function showFatalError(message: string): void {
    console.error(message);

    const errorElement = document.createElement("div");

    errorElement.textContent = message;
    errorElement.setAttribute("role", "alert");

    document.body?.appendChild(errorElement);
}

// 6. Validate question data
function isQuestion(value: unknown): value is Question {

    if (typeof value !== "object" || value === null) {
        return false;
    }

    const q = value as Record<string, unknown>;

    return (
        typeof q.id === "number" &&
        Number.isInteger(q.id) &&
        typeof q.question === "string" &&
        q.question.trim().length > 0 &&
        Array.isArray(q.options) &&
        q.options.length > 0 &&
        q.options.every(
            (option: unknown) =>
                typeof option === "string" &&
                option.trim().length > 0
        ) &&
        typeof q.correctAnswer === "string" &&
        q.options.includes(q.correctAnswer)
    );
}

// Validate the complete questions array
function validateQuestions(data: unknown): data is Question[] {
    return Array.isArray(data) && data.every(isQuestion);
}

// 7. Escape HTML to prevent unsafe rendering
function escapeHTML(value: string): string {

    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// 8. Display an empty quiz message
function showEmptyQuiz(): void {

    if (!app) return;

    app.innerHTML = `
        <h2>Simple Quiz</h2>
        <p>No questions are available at the moment.</p>
    `;
}

// 9. Display the question
function renderQuiz(): void {

    // Check whether the application container exists
    if (!app) {
        showFatalError("Application container with ID 'app' was not found.");
        return;
    }

    try {

        // Validate question data before rendering
        if (!validateQuestions(questions)) {
            app.textContent = "Error: Invalid quiz question data.";
            return;
        }

        // Handle an empty questions array
        if (questions.length === 0) {
            showEmptyQuiz();
            return;
        }

        // Display results after submission
        if (submitted) {
            showResults();
            return;
        }

        // Validate the current question index
        if (
            !Number.isInteger(currentIndex) ||
            currentIndex < 0 ||
            currentIndex >= questions.length
        ) {
            currentIndex = 0;
        }

        const q = questions[currentIndex];

        app.innerHTML = `
            <h2>Simple Quiz</h2>

            <p>Question ${currentIndex + 1} of ${questions.length}</p>

            <h3>${escapeHTML(q.question)}</h3>

            ${q.options.map((option, index) => `
                <button
                    class="option ${
                        selectedAnswers[currentIndex] === option
                            ? "selected"
                            : ""
                    }"
                    data-option-index="${index}"
                >
                    ${escapeHTML(option)}
                </button>
            `).join("")}

            <p id="message" role="alert"></p>

            <button id="previous">Previous</button>
            <button id="next">Next</button>
            <button id="submit">Submit Quiz</button>
        `;

        // 10. Select an answer
        document.querySelectorAll<HTMLButtonElement>(".option")
            .forEach(button => {

                button.addEventListener("click", () => {

                    // Do not allow changes after submission
                    if (submitted) return;

                    const optionIndex = Number(
                        button.dataset.optionIndex
                    );

                    // Validate the selected option
                    if (
                        !Number.isInteger(optionIndex) ||
                        optionIndex < 0 ||
                        optionIndex >= q.options.length
                    ) {
                        const message =
                            document.getElementById("message");

                        if (message) {
                            message.textContent = "Invalid option selected.";
                        }

                        return;
                    }

                    selectedAnswers[currentIndex] =
                        q.options[optionIndex];

                    renderQuiz();
                });
            });

        // 11. Navigate to the previous question
        document.getElementById("previous")
            ?.addEventListener("click", () => {

                if (submitted) return;

                if (currentIndex > 0) {
                    currentIndex--;
                    renderQuiz();
                }
            });

        // 12. Navigate to the next question
        document.getElementById("next")
            ?.addEventListener("click", () => {

                if (submitted) return;

                if (currentIndex < questions.length - 1) {
                    currentIndex++;
                    renderQuiz();
                }
            });

        // 13. Submit the quiz
        document.getElementById("submit")
            ?.addEventListener("click", () => {

                // Prevent repeated submission
                if (submitted) return;

                // Check whether every question has a valid answer
                const unanswered = questions.some(
                    (question, index) => {
                        const answer = selectedAnswers[index];

                        return (
                            typeof answer !== "string" ||
                            !question.options.includes(answer)
                        );
                    }
                );

                if (unanswered) {

                    const message =
                        document.getElementById("message");

                    if (message) {
                        message.textContent =
                            "Please answer all questions before submitting.";
                    }

                    return;
                }

                submitted = true;
                renderQuiz();
            });

    } catch (error) {

        console.error("Quiz rendering failed:", error);

        app.textContent =
            "Something went wrong while displaying the quiz. Please restart the application.";
    }
}

// 14. Calculate the score
function calculateScore(): QuizResult {

    let correct = 0;

    questions.forEach((question, index) => {

        if (
            selectedAnswers[index] === question.correctAnswer
        ) {
            correct++;
        }
    });

    return {
        score: correct,
        correct: correct,
        incorrect: questions.length - correct
    };
}

// 15. Display results and answer review
function showResults(): void {

    if (!app) return;

    const result = calculateScore();

    app.innerHTML = `
        <h2>Quiz Results</h2>

        <p>Total Score: ${result.score}/${questions.length}</p>

        <p>Correct Answers: ${result.correct}</p>

        <p>Incorrect Answers: ${result.incorrect}</p>

        <h3>Answer Review</h3>

        ${questions.map((q, index) => `
            <p>
                <strong>${escapeHTML(q.question)}</strong><br>

                Your Answer:
                ${escapeHTML(selectedAnswers[index] ?? "Not answered")}
                <br>

                Correct Answer:
                ${escapeHTML(q.correctAnswer)}
            </p>
        `).join("")}

        <button id="restart">Restart Quiz</button>
    `;

    // 16. Restart the quiz
    document.getElementById("restart")
        ?.addEventListener("click", restartQuiz);
}

// 17. Reset all quiz data
function restartQuiz(): void {

    currentIndex = 0;

    selectedAnswers = questions.map(() => undefined);

    submitted = false;

    renderQuiz();
}

// 18. Start the application
if (!app) {

    showFatalError(
        "Application container with ID 'app' was not found."
    );

} else {

    renderQuiz();
}
