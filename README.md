<div align="center">

# ⚽ BALL KNOWLEDGE

### You Watch Football. But Do You Know Ball?

An interactive football quiz that tests your knowledge of football history, legendary players, and tactical intelligence.

https://github.com/user-attachments/assets/dffc8e5a-ccda-4d82-8305-039db69cdb4f

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Everyone watches football. Not everyone understands it.**

</div>

---

## 📌 About The Project

**Ball Knowledge** is an interactive football quiz application built using HTML, CSS, and Vanilla JavaScript.

The application challenges players with 20 questions covering football heritage, legendary players, iconic moments, and tactical concepts.

Players must answer questions under time pressure while tracking their score and progress. At the final whistle, they receive a performance summary and a humorous verdict based on their football knowledge.

The project features a modern liquid-glass interface with responsive layouts, smooth animations, and dynamic content.

## 📸 Project Screenshots

<div align="center">

| Preview 1 | Preview 2 |
|:---:|:---:|
| <img src="outputs/output_1.png" width="400" alt="Application Preview 1"> | <img src="outputs/output_2.png" width="400" alt="Application Preview 2"> |

| Preview 3 | Preview 4 |
|:---:|:---:|
| <img src="outputs/output_3.png" width="400" alt="Application Preview 3"> | <img src="outputs/output_4.png" width="400" alt="Application Preview 4"> |

</div>

## ✨ Features

- **20 Football Questions:** Covers football history, players, iconic moments, and tactical concepts.
- **Question Timer:** 15 seconds to answer each question.
- **Total Timer:** A maximum of 5 minutes to complete the quiz.
- **Automatic Advancement:** Moves to the next question when the question timer expires.
- **Question Skipping:** Allows players to skip unanswered questions.
- **Instant Answer Feedback:** Highlights correct answers in green and incorrect answers in red.
- **Answer Validation:** Prevents players from answering the same question multiple times.
- **Live Score Tracking:** Updates the score dynamically.
- **Progress Bar:** Displays progress throughout the quiz.
- **Performance Summary:** Displays correct, wrong, and unanswered question counts.
- **Post-Match Verdict:** Delivers humorous comments based on the final score.
- **Play Again:** Restarts the quiz and resets all variables and timers.
- **Liquid-Glass UI:** Modern translucent cards, gradients, and animations.
- **Responsive Design:** Supports desktop and mobile devices.

## 🎮 Quiz Rules

| Rule | Details |
|---|---|
| Total Questions | 20 |
| Time Per Question | 15 seconds |
| Total Quiz Duration | 5 minutes |
| Correct Answer | +1 point |
| Wrong Answer | 0 points |
| Unanswered Question | 0 points |
| Maximum Score | 20 |

## 🏆 Post-Match Verdict

Your final score determines whether you actually know ball.

| Score | Verdict |
|:---:|---|
| 20 | Sir Alex Ferguson wants your number. |
| 16–19 | Elite ball knowledge. |
| 12–15 | Decent baller, but not world-class yet. |
| 8–11 | Your entire football education came from Instagram reels. |
| 4–7 | The quiz is finished. Now you can stop pretending you understand football. |
| 0–3 | Leave football before football leaves you. |

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Liquid-glass styling, responsive layouts, and animations |
| Vanilla JavaScript | Quiz logic, timers, validation, and DOM manipulation |
| Font Awesome | Interface icons |
| Google Fonts | Typography |

## 📂 Project Structure

```text
ball-knowledge/
│
├── css/
│   ├── all.min.css
│   └── style.css
│
├── js/
│   └── index.js
│
├── outputs/
│   ├── output_1.png
│   ├── output_2.png
│   ├── output_3.png
│   └── output_4.png
│
├── webfonts/
│   ├── fa-brands-400.woff2
│   ├── fa-regular-400.woff2
│   ├── fa-solid-900.woff2
│   └── fa-v4compatibility.woff2
│
├── index.html
└── README.md
```

## ⚙️ How It Works

The quiz uses a JavaScript array of objects to store questions, answer options, and correct answer indexes.

A `currentIndex` variable keeps track of the currently displayed question.

Separate variables manage the player's score, correct answers, wrong answers, unanswered questions, and remaining time.

### JavaScript Functions

| Function | Purpose |
|---|---|
| `startQuiz()` | Starts the quiz and initializes both timers. |
| `showQuestion()` | Displays the current question and its answer options. |
| `selectAnswer()` | Validates the selected answer and updates the score. |
| `nextQuestion()` | Advances to the next question or ends the quiz. |
| `startQuestionTimer()` | Manages the individual question countdown. |
| `startTotalTimer()` | Manages the overall quiz countdown. |
| `endQuiz()` | Calculates and displays the final results and verdict. |
| `restartQuiz()` | Resets the application and starts a new quiz. |

The application uses `setInterval()` and `clearInterval()` to manage independent timers.

DOM manipulation dynamically updates questions, answer options, scores, progress, timers, and results without reloading the page.

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Husen77k/ball_knowledge-quiz-app-.git
```

### 2. Open the Project

```bash
cd ball_knowledge-quiz-app-
```

### 3. Run the Project

Open `index.html` in your browser.

You can also use the **Live Server** extension in Visual Studio Code.

No additional dependencies, frameworks, or installations are required.

## 🎯 Learning Objectives

This project helped me practise and understand:

- JavaScript arrays and objects.
- DOM selection and manipulation.
- Event listeners and event handling.
- Functions and conditional statements.
- Loops and array indexing.
- Boolean variables and state management.
- Answer validation and score calculation.
- `setInterval()` and `clearInterval()`.
- Independent timer management.
- Dynamic content rendering.
- Application state resetting.
- CSS animations and responsive design.
- Connecting HTML, CSS, and JavaScript.

## 🤖 Development Approach

The HTML and CSS interface was developed with AI assistance.

The JavaScript functionality was implemented manually as a learning exercise, focusing on understanding the logic behind each feature rather than simply copying a complete solution.

## 👨‍💻 Author

**Husen Khadki**

Computer Science Engineering Student | JavaScript Learner

GitHub: [@Husen77k](https://github.com/Husen77k)

---

## ⚠️ Disclaimer

This project was created for educational and entertainment purposes.

It is not affiliated with FIFA, UEFA, or any professional football organization.

The post-match verdicts are intended purely as football banter.

---

<div align="center">

### ⚽ BUILT FOR THE LOVE OF THE GAME.

**Leave football before football leaves you.**

</div>
