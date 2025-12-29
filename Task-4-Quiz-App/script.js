const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is used for web interactivity?",
        options: ["HTML", "CSS", "JavaScript", "PHP"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".options span");
const answers = document.getElementsByName("answer");
const nextBtn = document.getElementById("nextBtn");
const errorEl = document.getElementById("error");

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;

    optionsEl.forEach((span, index) => {
        span.textContent = q.options[index];
    });

    answers.forEach(answer => answer.checked = false);
}

nextBtn.addEventListener("click", () => {
    let selected = -1;

    answers.forEach((answer, index) => {
        if (answer.checked) {
            selected = index;
        }
    });

    if (selected === -1) {
        errorEl.textContent = "Please select an answer before continuing.";
        return;
    }

    errorEl.textContent = "";

    if (selected === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("question-box").classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");
    document.getElementById("score").textContent =
        `You scored ${score} out of ${questions.length}`;
}

loadQuestion();
