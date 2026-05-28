const operators = ['+', '-', '*'];
let num1, num2, operator, correctAnswer;
let score = 0;

const questionElement = document.getElementById('question');
const answerInput = document.getElementById('answer');
const scoreElement = document.getElementById('score');
const messageElement = document.getElementById('message');
const divQuestions = document.getElementById('div-questions');
const divSuccess = document.getElementById('div-success');

generateQuestion();

function generateQuestion() {
    num1 = Math.floor(Math.random() * 11);
    num2 = Math.floor(Math.random() * 11);

    const randomOperatorIndex = Math.floor(Math.random() * operators.length);
    operator = operators[randomOperatorIndex];

    questionElement.textContent = `${num1} ${operator} ${num2}`;

    if (operator === '+') {
        correctAnswer = num1 + num2;
    } else if (operator === '-') {
        correctAnswer = num1 - num2;
    } else if (operator === '*') {
        correctAnswer = num1 * num2;
    }
}

function checkAnswer() {
    const userAnswer = Number(answerInput.value);

    if (answerInput.value.trim() === "") {
        messageElement.textContent = "Please enter an answer.";
        messageElement.style.color = "orange";
        return;
    }

    if (userAnswer === correctAnswer) {
        score++;
        scoreElement.textContent = score;
        messageElement.textContent = "Correct!";
        messageElement.style.color = "green";
    } else {
        messageElement.textContent = `Wrong! Correct answer was ${correctAnswer}.`;
        messageElement.style.color = "red";
    }

    answerInput.value = '';

    if (score >= 5) {
        divQuestions.style.display = 'none';
        divSuccess.style.display = 'block';
    } else {
        generateQuestion();
    }
}

function playAgain() {

    score = 0;
    scoreElement.textContent = score;
    messageElement.textContent = '';

    divQuestions.style.display = 'block';
    divSuccess.style.display = 'none';

    generateQuestion();
}