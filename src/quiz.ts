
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

const app = document.getElementById("app")!;

function escapeHTML(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// 5. Display the question
function renderQuiz(): void {

    if (submitted) {
        showResults();
        return;
    }

    const q = questions[currentIndex];

    app.innerHTML = `
        <h2>Simple Quiz</h2>

        <p>Question ${currentIndex + 1} of ${questions.length}</p>

        <h3>${q.question}</h3>

       ${q.options.map(option => `
            <button class="option ${
                selectedAnswers[currentIndex] === option
                ? "selected" : ""
            }" data-option="${escapeHTML(option)}">
                ${escapeHTML(option)}
            </button>
        `).join("")}

        <p id="message"></p>

        <button id="previous">Previous</button>
        <button id="next">Next</button>
        <button id="submit">Submit Quiz</button>
    `;

    // 6. Select an answer
    document.querySelectorAll<HTMLButtonElement>(".option")
        .forEach(button => {
            button.addEventListener("click", () => {
                selectedAnswers[currentIndex] =
                    button.dataset.option!;
                renderQuiz();
            });
        });

    // 7. Navigate between questions
    document.getElementById("previous")!.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            renderQuiz();
        }
    });

    document.getElementById("next")!.addEventListener("click", () => {
        if (currentIndex < questions.length - 1) {
            currentIndex++;
            renderQuiz();
        }
    });

    // 8. Submit the quiz
    document.getElementById("submit")!.addEventListener("click", () => {

        const unanswered = selectedAnswers.some(
            answer => answer === undefined
        );

        if (unanswered) {
            document.getElementById("message")!.textContent =
                "Please answer all questions before submitting.";
            return;
        }

        submitted = true;
        renderQuiz();
    });
}

// 9. Calculate the score
function calculateScore(): QuizResult {

    let correct = 0;

    questions.forEach((question, index) => {
        if (selectedAnswers[index] === question.correctAnswer) {
            correct++;
        }
    });

    return {
        score: correct,
        correct: correct,
        incorrect: questions.length - correct
    };
}

// 10. Display results and review

// 10. Display results and review
function showResults(): void {

    const result = calculateScore();

    app.innerHTML = `
        <h2>Quiz Results</h2>

        <p>Total Score: ${result.score}/${questions.length}</p>
        <p>Correct Answers: ${result.correct}</p>
        <p>Incorrect Answers: ${result.incorrect}</p>

        <h3>Answer Review</h3>

        ${questions.map((q, index) => `
            <p>
                ${escapeHTML(q.question)}<br>
                Your Answer: ${escapeHTML(selectedAnswers[index] ?? "Not answered")}<br>
                Correct Answer: ${escapeHTML(q.correctAnswer)}
            </p>
        `).join("")}

        <button id="restart">Restart Quiz</button>
    `;

    // 11. Restart the quiz
    document.getElementById("restart")!.addEventListener("click", restartQuiz);
}


// 12. Reset all quiz data
function restartQuiz(): void {

    currentIndex = 0;
    selectedAnswers = questions.map(() => undefined);
    submitted = false;

    renderQuiz();
}

// Start the application
renderQuiz();
