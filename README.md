# TypeScript Quiz App

## Project Description
This is a simple multiple-choice quiz application developed using HTML, CSS, and TypeScript. It displays one question at a time and allows users to select answers, navigate between questions, and view their final score.

## Features
- Displays 5 multiple-choice questions.
- Provides 4 options for each question.
- Displays one question at a time.
- Allows users to navigate using Previous and Next buttons, disabled on the first and last question.
- Marks every question as mandatory with an asterisk.
- Saves selected answers while navigating between questions.
- Shows quiz progress.
- Validates that all questions are answered before submission.
- Displays the final score, correct answers, and incorrect answers.
- Provides an answer review showing selected and correct answers.
- Allows users to restart the quiz.

## Technologies Used
- **HTML:** Creates the structure of the application.
- **CSS:** Styles the quiz interface.
- **TypeScript:** Handles quiz logic, answer selection, navigation, and score calculation.
- **Node.js and npm:** Used to install and manage TypeScript.
- **TypeScript Compiler (tsc):** Converts TypeScript code into JavaScript.

## Project Structure

```text
QuizApp/
│
├── src/
│   ├── quiz.ts          Quiz state and user actions
│   ├── quiz.question.view.ts   Question screen
│   ├── quiz.results.view.ts    Results screen
│   ├── quiz.validation.ts      Data and answer checks
│   ├── quiz.score.ts           Score calculation
│   ├── quiz.utils.ts           Shared helpers
│   ├── quiz.const.ts    Questions and messages
│   └── quiz.type.ts     Interfaces
│
├── dist/
│   └── *.js             Compiled output
│
├── node_modules/
│
├── index.html
├── style.css
├── tsconfig.json
├── package.json
├── package-lock.json
└── README.md
```

## How to Run the Project

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Open the terminal in the project directory.
4. Install the required dependencies:

```bash
npm install
```

5. Compile the TypeScript code:

```bash
npx tsc
```

6. Open `index.html` using the VS Code Live Server extension. The app uses JavaScript modules, so double-clicking the file will not work.

7. The quiz application will open in your browser.

**Note:** Whenever you modify a file in `src`, run `npx tsc` again to generate the updated JavaScript file in the `dist` folder.

## TypeScript Concepts Used
- **Interface:** Defines the structure of quiz questions and results.
- **Arrays:** Stores questions and selected answers.
- **Functions:** Handles rendering, navigation, score calculation, and restarting.
- **DOM Manipulation:** Updates the quiz content dynamically.
- **Event Listeners:** Handles button clicks and answer selection.
- **Type Annotations:** Defines the expected data types of variables and functions.
- **Array Methods:** Uses `map`, `forEach`, and `some` to work with quiz data.