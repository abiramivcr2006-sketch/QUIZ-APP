const quizData = [

{
question:"What is the capital of India?",
answers:["Delhi","Mumbai","Chennai","Kolkata"],
correct:"Delhi"
},

{
question:"2 + 2 = ?",
answers:["2","3","4","5"],
correct:"4"
},

{
question:"HTML stands for?",
answers:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Home Tool Markup Language",
"Hyper Transfer Markup Language"
],
correct:"Hyper Text Markup Language"
}

];

let currentQuestion = 0;
let score = 0;

const questionElement =
document.getElementById("question");

const answersElement =
document.getElementById("answers");

const nextBtn =
document.getElementById("nextBtn");

const scoreElement =
document.getElementById("score");

function loadQuestion(){

const q = quizData[currentQuestion];

questionElement.innerText =
q.question;

answersElement.innerHTML = "";

q.answers.forEach(answer => {

const btn =
document.createElement("button");

btn.innerText = answer;

btn.onclick = () => checkAnswer(answer);

answersElement.appendChild(btn);

});

}

function checkAnswer(answer){

if(answer === quizData[currentQuestion].correct){

score++;

}

currentQuestion++;

if(currentQuestion < quizData.length){

loadQuestion();

}
else{

questionElement.innerText =
"Quiz Completed";

answersElement.innerHTML = "";

scoreElement.innerText =
"Your Score: " +
score +
"/" +
quizData.length;

}

}

loadQuestion();