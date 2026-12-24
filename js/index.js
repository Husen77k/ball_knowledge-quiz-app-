const questions = [
  {
    question: "Which player won the 1993 Ballon d'Or?",
    options: [
      "Romario",
      "Roberto Baggio",
      "Marco van Basten",
      "Hristo Stoichkov",
    ],
    answer: 1,
  },
  {
    question: "What is the primary role of a Regista?",
    options: [
      "Press opposition centre-backs",
      "Make overlapping runs",
      "Control play from deep midfield",
      "Attack the penalty box",
    ],
    answer: 2,
  },
  {
    question:
      "How many goals did Cristiano Ronaldo score for Manchester United in all competitions during the 2007-08 season?",
    options: ["38", "46", "42", "40"],
    answer: 2,
  },
  {
    question:
      "Who assisted Zidane's iconic volley in the 2002 Champions League final?",
    options: ["Luis Figo", "Raul", "Guti", "Roberto Carlos"],
    answer: 3,
  },
  {
    question: "What is the primary tactical purpose of a false nine?",
    options: [
      "Stay between the centre-backs",
      "Drop deep and disrupt defensive positioning",
      "Provide permanent attacking width",
      "Defend alongside the defensive midfielder",
    ],
    answer: 1,
  },
  {
    question:
      "Which manager converted Andrea Pirlo into a deep-lying playmaker at Brescia?",
    options: [
      "Carlo Ancelotti",
      "Marcello Lippi",
      "Carlo Mazzone",
      "Fabio Capello",
    ],
    answer: 2,
  },
  {
    question:
      "Which player won the Champions League with Ajax, Real Madrid and AC Milan?",
    options: [
      "Clarence Seedorf",
      "Edgar Davids",
      "Patrick Kluivert",
      "Frank Rijkaard",
    ],
    answer: 0,
  },
  {
    question: "What does Gegenpressing primarily involve?",
    options: [
      "Defending in a low block",
      "Maintaining possession in defence",
      "Attacking exclusively through the wings",
      "Pressing immediately after losing possession",
    ],
    answer: 3,
  },
  {
    question: "Who scored both goals for Brazil in the 2002 World Cup final?",
    options: ["Rivaldo", "Ronaldo Nazario", "Ronaldinho", "Roberto Carlos"],
    answer: 1,
  },
  {
    question:
      "Which manager coached AC Milan to consecutive European Cup titles in 1989 and 1990?",
    options: [
      "Fabio Capello",
      "Giovanni Trapattoni",
      "Arrigo Sacchi",
      "Carlo Ancelotti",
    ],
    answer: 2,
  },
  {
    question: "Which club did Toni Kroos join on loan in 2009?",
    options: [
      "Bayer Leverkusen",
      "Borussia Dortmund",
      "Schalke 04",
      "Werder Bremen",
    ],
    answer: 0,
  },
  {
    question:
      "What is the primary responsibility of an inverted full-back in possession?",
    options: [
      "Maintain maximum attacking width",
      "Stay alongside the goalkeeper",
      "Operate exclusively as a winger",
      "Move centrally to support midfield",
    ],
    answer: 3,
  },
  {
    question:
      "Who assisted Cristiano Ronaldo's header in the 2008 Champions League final?",
    options: ["Wes Brown", "Ryan Giggs", "Paul Scholes", "Wayne Rooney"],
    answer: 0,
  },
  {
    question:
      "Which club did Michael Owen join immediately after leaving Real Madrid?",
    options: [
      "Manchester United",
      "Liverpool",
      "Newcastle United",
      "Stoke City",
    ],
    answer: 2,
  },
  {
    question: "What is a half-space in football?",
    options: [
      "The channel between the central and wide areas",
      "The area behind the goalkeeper",
      "The space inside the centre circle",
      "The area directly beside the touchline",
    ],
    answer: 0,
  },
  {
    question:
      "Against which club did Cristiano Ronaldo score his first hat-trick for Manchester United in 2008?",
    options: ["Portsmouth", "Aston Villa", "Everton", "Newcastle United"],
    answer: 3,
  },
  {
    question:
      "Which manager led Porto to both the UEFA Cup in 2003 and Champions League in 2004?",
    options: [
      "Andre Villas-Boas",
      "Jose Mourinho",
      "Bobby Robson",
      "Fernando Santos",
    ],
    answer: 1,
  },
  {
    question:
      "Which club did Roberto Baggio join immediately after leaving Juventus in 1995?",
    options: ["Inter Milan", "Bologna", "AC Milan", "Brescia"],
    answer: 2,
  },
  {
    question: "What is the main tactical purpose of a third-man combination?",
    options: [
      "Find a player through an intermediary when the direct passing route is blocked",
      "Keep three defenders permanently behind the ball",
      "Create a three-player defensive wall",
      "Force the opposition goalkeeper to distribute long",
    ],
    answer: 0,
  },
  {
    question:
      "Which player scored the winning goal for Ajax in the 1995 Champions League final?",
    options: [
      "Jari Litmanen",
      "Marc Overmars",
      "Finidi George",
      "Patrick Kluivert",
    ],
    answer: 3,
  },
];

let currentIndex = 0;
let score = 0;
let correctAns = 0;
let wrongAns = 0;
let unAnswered = 0;

let questionTime = 15;
let totalTime = 300;

let questionInterval;
let totalInterval;
let answered = false;

const questionElement = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const nextButton = document.getElementById("next-btn");

function showQuestion() {
  let currentQuestion = questions[currentIndex];
  questionElement.textContent = currentQuestion.question;

  for (let i = 0; i < optionButtons.length; i++) {
    optionButtons[i].textContent = currentQuestion.options[i];
    optionButtons[i].classList.remove("correct", "wrong");
  }
  document.getElementById("question-count").textContent =
    "Question " + (currentIndex + 1) + " of " + questions.length;
  answered = false;
  questionTime = 15;
  startQuestionTimer();
  document.getElementById("progress").style.width =
    ((currentIndex + 1) / questions.length) * 100 + "%";
}

function startQuiz() {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("quiz").style.display = "block";

  showQuestion();
  startTotalTimer();
}
document.getElementById("start-btn").addEventListener("click", startQuiz);
optionButtons.forEach(function (button, index) {
  button.onclick = function () {
    selectAnswer(index);
  };
});

function selectAnswer(selectedIndex) {
  if (answered === true) {
    return;
  }

  answered = true;
  clearInterval(questionInterval);

  const correctIndex = questions[currentIndex].answer;

  if (selectedIndex === correctIndex) {
    score++;
    correctAns++;
  } else {
    wrongAns++;
    optionButtons[selectedIndex].classList.add("wrong");
  }

  optionButtons[correctIndex].classList.add("correct");

  document.getElementById("score").textContent = "Score : " + score;
}

function nextQuestion() {
  if (answered === false) {
    unAnswered++;
    answered = true;
  }

  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    endQuiz();
  }
}
nextButton.addEventListener("click", nextQuestion);

function startQuestionTimer() {
  clearInterval(questionInterval);

  document.getElementById("timer").textContent = questionTime;

  questionInterval = setInterval(() => {
    questionTime--;
    document.getElementById("timer").textContent = questionTime;

    if (questionTime <= 0) {
      clearInterval(questionInterval);
      unAnswered++;
      answered = true;
      nextQuestion();
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(questionInterval);
  clearInterval(totalInterval);
  unAnswered = questions.length - correctAns - wrongAns;
  console.log("Quiz Completed!");
  console.log("Score:", score);
  console.log("Correct:", correctAns);
  console.log("Wrong:", wrongAns);
  console.log("Unanswered:", unAnswered);
  nextButton.disabled = true;
  answered = true;
  document.getElementById("quiz").style.display = "none";
  document.getElementById("results").style.display = "block";
  document.getElementById("final-score").textContent =
    score + "/" + questions.length;
  document.getElementById("correct-count").textContent = correctAns;
  document.getElementById("wrong-count").textContent = wrongAns;
  document.getElementById("unanswered-count").textContent = unAnswered;
  let taunt = document.getElementById("taunt");

if (score === 20) {
    taunt.textContent = "Sir Alex Ferguson wants your number.";
} else if (score >= 16) {
    taunt.textContent = "Elite ball knowledge. You understand the beautiful game.";
} else if (score >= 12) {
    taunt.textContent = "Decent baller, but you're not world-class yet.";
} else if (score >= 8) {
    taunt.textContent = "Your entire football education came from Instagram reels.";
} else if (score >= 4) {
    taunt.textContent = "The quiz is finished. Now you can stop pretending you understand football.";
} else {
    taunt.textContent = "Leave The Football Before Football Leaves You";
}
}
function startTotalTimer() {
  totalInterval = setInterval(() => {
    let minutes = Math.floor(totalTime / 60);
    let seconds = totalTime % 60;
    totalTime--;
    document.getElementById("total-timer").textContent =
      String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
    if (totalTime <= 0) {
      clearInterval(totalInterval);
      endQuiz();
    }
  }, 1000);
}

function restartQuiz() {
  clearInterval(questionInterval);
  clearInterval(totalInterval);
  currentIndex = 0;
  score = 0;
  correctAns = 0;
  wrongAns = 0;
  unAnswered = 0;

  questionTime = 15;
  totalTime = 300;
  answered = false;
  document.getElementById("results").style.display = "none";
document.getElementById("quiz").style.display = "block";
document.getElementById("score").textContent = "Score : 0";
document.getElementById("total-timer").textContent = "05:00";

nextButton.disabled = false;

showQuestion();
startTotalTimer();
}
document.getElementById("restart-btn").addEventListener("click", restartQuiz);