// ---------------- QUIZ QUESTIONS ----------------
const quizData = [
    { question: "1. What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: "Delhi" },
    { question: "2. Which language runs in a web browser?", options: ["Python", "JavaScript", "C++", "Java"], answer: "JavaScript" },
    { question: "3. What does CSS stand for?", options: ["Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets"], answer: "Cascading Style Sheets" },
    { question: "4. Which HTML tag is used to define an internal stylesheet?", options: ["<style>", "<script>", "<css>", "<head>"], answer: "<style>" },
    { question: "5. Inside which HTML element do we put JavaScript?", options: ["<js>", "<javascript>", "<script>", "<code>"], answer: "<script>" },
    { question: "6. What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Digital Order Model", "Dynamic Object Mode"], answer: "Document Object Model" },
    { question: "7. Which company developed JavaScript?", options: ["Netscape", "Google", "Microsoft", "Apple"], answer: "Netscape" },
    { question: "8. Which symbol is used for comments in JavaScript?", options: ["//", "#", "<!-- -->", "**"], answer: "//" },
    { question: "9. Which property is used to change background color in CSS?", options: ["bgcolor", "background-color", "color", "background"], answer: "background-color" },
    { question: "10. Which HTML tag is used to display images?", options: ["<image>", "<img>", "<src>", "<picture>"], answer: "<img>" },
    { question: "11. Which CSS property controls text size?", options: ["font-style", "text-size", "font-size", "text-style"], answer: "font-size" },
    { question: "12. Which HTML element is used for the largest heading?", options: ["<h1>", "<h6>", "<header>", "<head>"], answer: "<h1>" },
    { question: "13. Which tag is used to create a hyperlink?", options: ["<a>", "<link>", "<href>", "<url>"], answer: "<a>" },
    { question: "14. Which attribute is used to provide a unique name to an element?", options: ["class", "id", "key", "unique"], answer: "id" },
    { question: "15. Which of the following is a JavaScript framework?", options: ["React", "Laravel", "Django", "Flask"], answer: "React" },
    { question: "16. Which HTML attribute specifies an alternate text for an image?", options: ["title", "alt", "name", "src"], answer: "alt" },
    { question: "17. Which method is used to print something in the browser console?", options: ["console.print()", "console.output()", "console.log()", "print.console()"], answer: "console.log()" },
    { question: "18. Which CSS property makes text bold?", options: ["font-weight", "bold", "text-bold", "weight"], answer: "font-weight" },
    { question: "19. Which HTML element is used to collect user input?", options: ["<form>", "<input>", "<collect>", "<textbox>"], answer: "<input>" },
    { question: "20. Which HTML tag is used to define a table row?", options: ["<tr>", "<td>", "<table>", "<row>"], answer: "<tr>" }
];

let currentQuestion = 0;
let score = 0;
let currentUser = "";

// ---------------- USER LOGIN / REGISTER ----------------
function registerUser() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (!username || !password) {
        document.getElementById('login-msg').innerText = "Enter username & password.";
        return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[username]) {
        document.getElementById('login-msg').innerText = "User already exists!";
        return;
    }
    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));
    document.getElementById('login-msg').innerText = "✅ Registered! Now login.";
}

function loginUser() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    let users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[username] && users[username] === password) {
        currentUser = username;
        document.getElementById('login-register').style.display = "none";
        document.getElementById('quiz').style.display = "block";
        loadQuestion();
    } else {
        document.getElementById('login-msg').innerText = "❌ Invalid username or password.";
    }
}

function logout() {
    currentUser = "";
    document.getElementById('quiz').style.display = "none";
    document.getElementById('result').style.display = "none";
    document.getElementById('login-register').style.display = "block";
}

// ---------------- QUIZ LOGIC ----------------
function loadQuestion() {
    const questionEl = document.getElementById('question');
    const buttons = document.querySelectorAll('.answer-btn');
    const qData = quizData[currentQuestion];
    questionEl.innerText = qData.question;
    buttons.forEach((btn, i) => {
        btn.innerText = qData.options[i];
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });
}

function checkAnswer(btn) {
    const selected = btn.innerText;
    const correct = quizData[currentQuestion].answer;
    if (selected === correct) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        document.querySelectorAll('.answer-btn').forEach(b => {
            if (b.innerText === correct) b.classList.add('correct');
        });
    }

    document.querySelectorAll('.answer-btn').forEach(b => b.disabled = true);

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function showResult() {
    document.getElementById('quiz').style.display = "none";
    document.getElementById('result').style.display = "block";
    document.getElementById('user-name').innerText = currentUser;
    document.getElementById('score').innerText = score;
    document.getElementById('total').innerText = quizData.length;

    // Save user score
    let scores = JSON.parse(localStorage.getItem("scores")) || {};
    scores[currentUser] = score;
    localStorage.setItem("scores", JSON.stringify(scores));
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById('result').style.display = "none";
    document.getElementById('quiz').style.display = "block";
    loadQuestion();
}
