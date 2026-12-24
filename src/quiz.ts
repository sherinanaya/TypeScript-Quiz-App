import { APP_ID, MESSAGES, QUESTIONS } from "./quiz.const.js";
import type { QuizState } from "./quiz.type.js";
import { renderQuestion, showMessage } from "./quiz.question.view.js";
import { renderResults } from "./quiz.results.view.js";
import { calculateResult } from "./quiz.score.js";
import { showFatalError } from "./quiz.utils.js";
import { getUnansweredNumbers, validateQuestions } from "./quiz.validation.js";

function createInitialState(): QuizState {
    return {
        currentIndex: 0,
        selectedAnswers: QUESTIONS.map(() => undefined),
        submitted: false
    };
}

let state = createInitialState();

function render(container: HTMLElement): void {
    const { currentIndex, selectedAnswers, submitted } = state;

    try {
        if (submitted) {
            const result = calculateResult(QUESTIONS, selectedAnswers);
            renderResults(container, QUESTIONS, selectedAnswers, result);
            return;
        }

        renderQuestion(
            container,
            QUESTIONS[currentIndex],
            currentIndex,
            QUESTIONS.length,
            selectedAnswers[currentIndex]
        );
    } catch (error) {
        console.error("Quiz rendering failed:", error);
        container.textContent = MESSAGES.renderFailed;
    }
}

function selectAnswer(optionIndex: number): boolean {
    const answer = QUESTIONS[state.currentIndex].options[optionIndex];

    if (answer === undefined) {
        return false;
    }

    state.selectedAnswers[state.currentIndex] = answer;
    return true;
}

function goToQuestion(index: number): void {
    if (index >= 0 && index < QUESTIONS.length) {
        state.currentIndex = index;
    }
}

function submitQuiz(): number[] {
    const unanswered = getUnansweredNumbers(QUESTIONS, state.selectedAnswers);

    state.submitted = unanswered.length === 0;
    return unanswered;
}

function restartQuiz(): void {
    state = createInitialState();
}

function restoreFocus(container: HTMLElement, button: HTMLButtonElement): void {
    const { action, optionIndex } = button.dataset;
    const selector = optionIndex === undefined
        ? `[data-action="${action}"]`
        : `[data-option-index="${optionIndex}"]`;

    container.querySelector<HTMLButtonElement>(selector)?.focus();
}

function handleClick(container: HTMLElement, event: Event): void {
    const button = (event.target as Element).closest<HTMLButtonElement>("button[data-action]");

    if (!button) return;

    switch (button.dataset.action) {
        case "select":
            if (!selectAnswer(Number(button.dataset.optionIndex))) {
                showMessage(container, MESSAGES.invalidOption);
                return;
            }
            break;
        case "previous":
            goToQuestion(state.currentIndex - 1);
            break;
        case "next":
            goToQuestion(state.currentIndex + 1);
            break;
        case "submit": {
            const unanswered = submitQuiz();

            if (unanswered.length > 0) {
                showMessage(container, `${MESSAGES.unanswered} ${unanswered.join(", ")}`);
                return;
            }
            break;
        }
        case "restart":
            restartQuiz();
            break;
    }

    render(container);
    restoreFocus(container, button);
}

function startQuiz(): void {
    const container = document.getElementById(APP_ID);

    if (!container) {
        showFatalError(MESSAGES.missingContainer);
        return;
    }

    if (!validateQuestions(QUESTIONS)) {
        container.textContent = MESSAGES.invalidData;
        return;
    }

    if (QUESTIONS.length === 0) {
        container.textContent = MESSAGES.noQuestions;
        return;
    }

    container.addEventListener("click", event => handleClick(container, event));
    render(container);
}

startQuiz();