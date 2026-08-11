const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },

    {
        question: "Which language is used to style web pages?",
        answers: [
            "HTML",
            "Python",
            "CSS",
            "Java"
        ],
        correct: 2
    },

    {
        question: "Which data structure follows FIFO?",
        answers: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],
        correct: 1
    },

    {
        question: "What does CPU stand for?",
        answers: [
            "Central Processing Unit",
            "Computer Processing Unit",
            "Central Program Unit",
            "Control Processing Unit"
        ],
        correct: 0
    },

    {
        question: "Which of the following is a programming language?",
        answers: [
            "HTTP",
            "Python",
            "HTML",
            "URL"
        ],
        correct: 1
    }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const questionNumber = document.getElementById("question-number");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

let currentQuestionIndex = 0;
let score = 0;


// Start Quiz
startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    currentQuestionIndex = 0;
    score = 0;

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    showQuestion();
}


// Display Question
function showQuestion() {

    resetQuestion();

    let currentQuestion = questions[currentQuestionIndex];

    questionNumber.innerText =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreElement.innerText = `Score: ${score}`;

    questionElement.innerText = currentQuestion.question;

    progressBar.style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;


    currentQuestion.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.innerText =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        answerButtons.appendChild(button);
    });
}


// Reset Question
function resetQuestion() {

    nextBtn.classList.add("hide");

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


// Select Answer
function selectAnswer(selectedIndex, selectedButton) {

    const currentQuestion = questions[currentQuestionIndex];

    const buttons =
        document.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });


    if (selectedIndex === currentQuestion.correct) {

        selectedButton.classList.add("correct");

        score++;

        scoreElement.innerText =
            `Score: ${score}`;

    } else {

        selectedButton.classList.add("wrong");

        buttons[currentQuestion.correct]
            .classList.add("correct");
    }

    nextBtn.classList.remove("hide");

    if (currentQuestionIndex === questions.length - 1) {

        nextBtn.innerText = "View Result";

    } else {

        nextBtn.innerText = "Next Question";
    }
}


// Next Question
nextBtn.addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();
    }
});


// Show Result
function showResult() {

    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    finalScore.innerText =
        `${score} / ${questions.length}`;

    const percentage =
        (score / questions.length) * 100;


    if (percentage === 100) {

        resultMessage.innerText =
            "🏆 Excellent! You got a perfect score!";

    } else if (percentage >= 70) {

        resultMessage.innerText =
            "🌟 Great job! Keep learning!";

    } else if (percentage >= 50) {

        resultMessage.innerText =
            "👍 Good attempt! Keep practicing!";

    } else {

        resultMessage.innerText =
            "💪 Don't give up! Try again!";
    }
}


// Restart Quiz
restartBtn.addEventListener("click", startQuiz);