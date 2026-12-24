import type { Question } from "./quiz.type.js";
import { escapeHTML } from "./quiz.utils.js";

function optionTemplate(option: string, index: number, isSelected: boolean): string {
    return `
        <button
            type="button"
            class="option ${isSelected ? "selected" : ""}"
            data-action="select"
            data-option-index="${index}"
            aria-pressed="${isSelected}"
        >
            ${escapeHTML(option)}
        </button>
    `;
}

export function renderQuestion(
    container: HTMLElement,
    question: Question,
    index: number,
    total: number,
    selectedAnswer: string | undefined
): void {
    const isFirst = index === 0;
    const isLast = index === total - 1;

    const options = question.options
        .map((option, optionIndex) =>
            optionTemplate(option, optionIndex, option === selectedAnswer)
        )
        .join("");

    container.innerHTML = `
        <h2>Simple Quiz</h2>
        <p>Question ${index + 1} of ${total}</p>
        <h3>
            ${escapeHTML(question.question)}
            <span class="required" title="Required">*</span>
        </h3>
        ${options}
        <p id="message" role="alert"></p>
        <button type="button" data-action="previous" ${isFirst ? "disabled" : ""}>Previous</button>
        <button type="button" data-action="next" ${isLast ? "disabled" : ""}>Next</button>
        <button type="button" data-action="submit">Submit Quiz</button>
    `;
}

export function showMessage(container: HTMLElement, text: string): void {
    const message = container.querySelector("#message");

    if (message) {
        message.textContent = text;
    }
}