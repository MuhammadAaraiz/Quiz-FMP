// Firebase Configuration
var firebaseConfig = {
    apiKey: "AIzaSyCAMe7ic9h5gXemv2DRXYPBgvbdgq0yJG4",
    authDomain: "quiz-fmp-6aab0.firebaseapp.com",
    databaseURL: "https://quiz-fmp-6aab0-default-rtdb.firebaseio.com",
    projectId: "quiz-fmp-6aab0",
    storageBucket: "quiz-fmp-6aab0.firebasestorage.app",
    messagingSenderId: "592104059895",
    appId: "1:592104059895:web:768094a0d3b49653a934f2"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
var database = firebase.database();
var quizRef = database.ref("quiz_results");

// User login prompt
let firstname = prompt("Enter your first name") || "Guest";
let lastname = prompt("Enter your last name") || "";
let user_name = firstname + " " + lastname;

// Data: Quiz Questions
let questions = [
    {
        question: "1) What does HTML stand for?",
        option1: "a) Hyperlinks and Text Markup Language",
        option2: "b) Home Tool Markup Language",
        option3: "c) HyperText Markup Language",
        option4: "d) Hyper Tool Multi Language",
        corrAnswer: "c) HyperText Markup Language"
    },
    {
        question: "2) Which language is used for styling web pages?",
        option1: "a) HTML",
        option2: "b) JavaScript",
        option3: "c) CSS",
        option4: "d) PHP",
        corrAnswer: "c) CSS"
    },
    {
        question: "3) Which tag is used to create a hyperlink in HTML?",
        option1: "a) <link>",
        option2: "b) <a>",
        option3: "c) <href>",
        option4: "d) <url>",
        corrAnswer: "b) <a>"
    },
    {
        question: "4) Which keyword is used to declare a variable in JavaScript?",
        option1: "a) var",
        option2: "b) int",
        option3: "c) string",
        option4: "d) value",
        corrAnswer: "a) var"
    },
    {
        question: "5) What does CSS stand for?",
        option1: "a) Computer Style Sheets",
        option2: "b) Creative Style System",
        option3: "c) Cascading Style Sheets",
        option4: "d) Colorful Style Sheets",
        corrAnswer: "c) Cascading Style Sheets"
    },
    {
        question: "6) Which symbol is used for comments in JavaScript?",
        option1: "a) <!-- -->",
        option2: "b) #",
        option3: "c) //",
        option4: "d) **",
        corrAnswer: "c) //"
    },
    {
        question: "7) Which HTML tag is used to display an image?",
        option1: "a) <picture>",
        option2: "b) <img>",
        option3: "c) <src>",
        option4: "d) <image>",
        corrAnswer: "b) <img>"
    },
    {
        question: "8) What is the file extension of JavaScript?",
        option1: "a) .html",
        option2: "b) .css",
        option3: "c) .js",
        option4: "d) .java",
        corrAnswer: "c) .js"
    },
    {
        question: "9) Which CSS property changes text color?",
        option1: "a) font-color",
        option2: "b) text-color",
        option3: "c) color",
        option4: "d) background-color",
        corrAnswer: "c) color"
    },
    {
        question: "10) Which one is a web browser?",
        option1: "a) Google",
        option2: "b) Chrome",
        option3: "c) HTML",
        option4: "d) JavaScript",
        corrAnswer: "b) Chrome"
    }
];

// DOM Elements
let button = document.getElementById("nxt_btn");
let question = document.getElementById("ques");
let option1 = document.getElementById("opt1");
let option2 = document.getElementById("opt2");
let option3 = document.getElementById("opt3");
let option4 = document.getElementById("opt4");
let start_timer = document.getElementById("timer");

// Global State
let index = 0;
let score = 0;
let sec = 59;
let min = 1;

// Function: Countdown Timer
function timer() {
    start_timer.innerText = `${min}:${sec}`;
    sec--;
    if (sec < 0) {
        min--;
        sec = 59;
        if (min < 0) {
            min = 1;
            sec = 59;
            nextQues();
        }
    }
}
setInterval(timer, 1000);

// Function: Load a question into the UI
function loadQuestion() {
    question.innerText = questions[index].question;
    option1.innerText = questions[index].option1;
    option2.innerText = questions[index].option2;
    option3.innerText = questions[index].option3;
    option4.innerText = questions[index].option4;
}

// Function: Handle "Next" button click
function nextQues() {
    let options = document.getElementsByClassName("options");

    // Check if the correct answer was selected
    for (let i = 0; i < options.length; i++) {
        if (options[i].checked) {
            let selectedoption = options[i].value;
            let getoption = questions[index - 1][`option${selectedoption}`];
            let corrAnswer = questions[index - 1][`corrAnswer`];
            if (getoption === corrAnswer) {
                score++;
            }
        }
        options[i].checked = false;
    }

    button.disabled = true;

    // Check if quiz is finished
    if (index > questions.length - 1) {
        let check_score = ((score / questions.length) * 100).toFixed(2);
        let title, icon;

        // Determine grade based on score
        if (check_score <= 30) { title = "Poor!"; icon = "error"; }
        else if (check_score < 60) { title = "Average, work hard!"; icon = "warning"; }
        else if (check_score < 80) { title = "Good, keep it up!"; icon = "success"; }
        else { title = "Excellent!"; icon = "success"; }

        // Save results to Firebase
        quizRef.push({
            name: user_name,
            score: check_score + "%"
        });

        // Show result popup
        Swal.fire({
            title: title,
            text: `Your score is ${check_score}%`,
            icon: icon,
            confirmButtonText: "Restart Quiz",
            showCancelButton: true,
            cancelButtonText: "Show Leaderboard",
        }).then((result) => {
            if (result.isConfirmed) {
                // Restart logic
                index = 0;
                score = 0;
                min = 1;
                sec = 59;
                loadQuestion();
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                window.location.href = "leaderboard.html";
            }
        });
    } else {
        // Load next question
        loadQuestion();
        index++;
    }
}

// Function: Enable the "Next" button when an option is selected
function start() {
    button.disabled = false;
}
