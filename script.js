const quiz = [
    {
        question: "¿Cuál es la capital de Francia?",
        answers: ["Madrid", "París", "Roma", "Berlín"],
        correct: 1
    },
    {
        question: "¿Cuál es el resultado de 5 × 5?",
        answers: ["20", "15", "30", "25"],
        correct: 3
    },
    {
        question: "¿Cuál es el resultado de 5 + 10 ?",
        answers: ["1", "8000", "15", "-0"],
        correct: 2
    }
];
let index = 0;
let score = 0;
let timer;
let timeLeft = 60;
const results = [];
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const endScreen = document.getElementById("endScreen");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const timerText = document.getElementById("timer");
const finalScore = document.getElementById("finalScore");
const resultList = document.getElementById("resultList");

document.getElementById("startBtn").addEventListener("click", startQuiz);
function startQuiz() {
    startScreen.style.display = "none";
    quizScreen.style.display = "block";
    loadQuestion();
    startTimer();
}
function startTimer() {
    timeLeft = 60;
    timerText.textContent = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        timerText.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            score--; 
            nextQuestion();
        }
    }, 1000);
}


function loadQuestion() {
    const q = quiz[index];
    questionText.textContent = q.question;
    answersContainer.innerHTML = "";
    q.answers.forEach((answer, i) => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.classList.add("answer");
        btn.addEventListener("click", () => checkAnswer(i));

        answersContainer.appendChild(btn);
    });
}

function checkAnswer(selected) {
    clearInterval(timer);
    const correctIndex = quiz[index].correct;
    const buttons = document.querySelectorAll(".answer");
    buttons.forEach((btn, i) => {
        if (i === correctIndex) btn.classList.add("correct");
        else if (i === selected) btn.classList.add("wrong");
        btn.disabled = true;
    });
    if (selected === correctIndex) score++;
    results.push({
        question: quiz[index].question,
        correct: quiz[index].answers[correctIndex],
        user: quiz[index].answers[selected]
    });
    setTimeout(nextQuestion, 1500);
}

function nextQuestion() {
    index++;
    if (index >= quiz.length) return endQuiz();
    loadQuestion();
    startTimer();
}

function endQuiz() {
    quizScreen.style.display = "none";
    endScreen.style.display = "block";
    finalScore.textContent = score;
    results.forEach(r => {
        const div = document.createElement("div");
        div.classList.add("result-item");
        div.innerHTML = `
            <strong>Pregunta:</strong> ${r.question}<br>
            <strong>Tu respuesta:</strong> ${r.user}<br>
            <strong>Correcta:</strong> ${r.correct} `;
        resultList.appendChild(div);
    });
}
