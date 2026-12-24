export interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: string;
}

export interface QuizResult {
    correct: number;
    incorrect: number;
}

export interface QuizState {
    currentIndex: number;
    selectedAnswers: (string | undefined)[];
    submitted: boolean;
}