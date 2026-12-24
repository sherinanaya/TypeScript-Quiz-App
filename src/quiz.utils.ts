export function escapeHTML(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function showFatalError(text: string): void {
    console.error(text);

    const errorElement = document.createElement("div");
    errorElement.textContent = text;
    errorElement.setAttribute("role", "alert");

    document.body?.appendChild(errorElement);
}