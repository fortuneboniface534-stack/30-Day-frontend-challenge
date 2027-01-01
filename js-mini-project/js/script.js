/* QUIZ QUESTIONS */

const questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Main Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style a webpage?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: 1
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [
            ".",
            "*",
            "#",
            "@"
        ],
        answer: 2
    },

    {
        question: "Which keyword creates a variable in JavaScript?",
        options: [
            "style",
            "var",
            "color",
            "html"
        ],
        answer: 1
    },

    {
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<link>",
            "<href>",
            "<a>",
            "<url>"
        ],
        answer: 2
    }

];


// SELECT HTML ELEMENTS

const welcomeScreen = document.querySelector("#welcomeScreen");

const quizScreen = document.querySelector("#quizScreen");

const resultScreen = document.querySelector("#resultScreen");

const startButton = document.querySelector("#startButton");

const questionNumber = document.querySelector("#questionNumber");

const scoreDisplay = document.querySelector("#scoreDisplay");

const questionText = document.querySelector("#question");

const answerOptions = document.querySelector("#answerOptions");

const feedback = document.querySelector("#feedback");

const nextButton = document.querySelector("#nextButton");

const progress = document.querySelector("#progress");

const finalScore = document.querySelector("#finalScore");

const resultMessage = document.querySelector("#resultMessage");

const restartButton = document.querySelector("#restartButton");


// QUIZ VARIABLES

let currentQuestion = 0;

let score = 0;


// START THE QUIZ

function startQuiz() {

    currentQuestion = 0;

    score = 0;

    welcomeScreen.classList.add("hidden");

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    showQuestion();

}


// DISPLAY A QUESTION

function showQuestion() {

    const current = questions[currentQuestion];

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    scoreDisplay.textContent = "Score: " + score;

    questionText.textContent = current.question;

    progress.style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    answerOptions.textContent = "";

    feedback.textContent = "";

    nextButton.classList.add("hidden");


    // Create the answer buttons

    current.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.addEventListener("click", function() {

            checkAnswer(index, button);

        });

        answerOptions.append(button);

    });

}


// CHECK THE ANSWER

function checkAnswer(selectedAnswer, clickedButton) {

    const correctAnswer = questions[currentQuestion].answer;

    const allButtons = answerOptions.querySelectorAll("button");

    // Prevent selecting another answer
    allButtons.forEach(function(button) {

        button.disabled = true;

    });


    if (selectedAnswer === correctAnswer) {

        score++;

        clickedButton.classList.add("correct");

        feedback.textContent = "Correct! Well done.";

        feedback.style.color = "green";

    } else {

        clickedButton.classList.add("wrong");

        feedback.textContent = "Incorrect! Try the next question.";

        feedback.style.color = "red";

        // Highlight the correct answer
        allButtons[correctAnswer].classList.add("correct");

    }


    scoreDisplay.textContent = "Score: " + score;

    nextButton.classList.remove("hidden");

}


// MOVE TO THE NEXT QUESTION

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}


// SHOW THE FINAL RESULT

function showResult() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent = score + "/" + questions.length;

    if (score === questions.length) {

        resultMessage.textContent = "Excellent! You got every question right.";

    } else if (score >= 3) {

        resultMessage.textContent = "Good job! Keep practising.";

    } else {

        resultMessage.textContent = "Keep learning. You can do better next time.";

    }

}


// RESTART THE QUIZ

function restartQuiz() {

    resultScreen.classList.add("hidden");

    startQuiz();

}


// BUTTON EVENTS

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);
