//PRESETS
const screenStart = document.querySelector('.screen-start');
const screenQuestions = document.querySelector('.screen-questions');
const screenResults = document.querySelector('.screen-results');
const titleQuestion = document.querySelector('#title-question');
const answersContainer = document.querySelector('.aswers-container')
const startBtn = document.querySelector('#start-btn');
const maxQuestionView = document.querySelector('.max-question-view');
const scoreView = document.querySelector('.score-view');
const scoreResult = document.querySelector('.score-result');
const restartBtn = document.querySelector('#restart-btn');
let maxQuestionResult = document.querySelector('.max-question-result');
const resultPhrase = document.querySelector('.result-phrase');
const progressBar = document.querySelector('.progress');

//QUESTIONS
const quizQuestions = [
    {
        question: "Qual é o principal JOB responsável por atualizar o Banco de Dados?",
        answers: [
            { text: "SJBDD01", correct: true},
            { text: "SJBDD02", correct: false},
            { text: "SJBDD03", correct: false},
            { text: "SJBDD04", correct: false}
        ]
    },
    {
        question: "Qual é a sequência responsável por apagar arquivos do Banco de Dados?",
        answers: [
            { text: "SJBDD04", correct: false},
            { text: "SJBDD03", correct: true},
            { text: "SJBDD02", correct: false},
            { text: "SJBDD01", correct: false}
        ]
    }, 
    {
        question: "Qual é o JOB responsável por preparar o sistema para dia o atual?",
        answers: [
            { text: "SJBDD01", correct: false},
            { text: "SJBDD02", correct: false},
            { text: "SJBDD03", correct: false},
            { text: "SJBDD04", correct: true}
        ]
    },
    {
        question: "Qual é o JOB responsável por preparar o sistema para dia o atual?",
        answers: [
            { text: "SJBDD01", correct: false},
            { text: "SJBDD02", correct: false},
            { text: "SJBDD03", correct: false},
            { text: "SJBDD04", correct: true}
        ]
    },
    
]

//EVENT LISTENERS
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click',restartQuiz)

//ATT VARS
maxQuestionView.textContent = quizQuestions.length;
let maxQuestion = quizQuestions.length;
let currentQuestionIndex = 0;
let score = 0;
let currentQuestionView = document.querySelector('.current-question-view');
let answerDisabled = false;
maxQuestionResult.textContent = maxQuestion;


function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    screenStart.classList.remove('active');
    screenQuestions.classList.add('active');
    
    showQuestions();
}

function showQuestions(){
    answerDisabled = false;
    answersContainer.textContent = "";
    

    const progressPercent = (currentQuestionIndex  / maxQuestion) * 100;
    progressBar.style.width = progressPercent + "%";


    scoreView.textContent = score;

    currentQuestionView.textContent = currentQuestionIndex + 1;
    let currentQuestion = quizQuestions[currentQuestionIndex];

    titleQuestion.textContent = currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.dataset.correct = answer.correct;
        button.classList.add('aswers-btn');
        button.addEventListener('click', selectAnswer);

        answersContainer.appendChild(button);
    })
}

function selectAnswer(event){
    if (answerDisabled) return;

    answerDisabled = true;
    
    const option = event.target;

    const isCorrect = option.dataset.correct === 'true';
    
    Array.from(answersContainer.children).forEach((button)=>{
        if (button.dataset.correct === 'true'){
            button.classList.add('correct');
        } else if (button === option){
            button.classList.add('incorrect');
        }
    })

    if (isCorrect){
        score++
    }

    setTimeout (() => {
        currentQuestionIndex++

        if (currentQuestionIndex < maxQuestion ) {
            showQuestions();
        } else {
            screenQuestions.classList.remove('active');
            screenResults.classList.add('active');
            scoreResult.textContent = score;

            let resultPercent = score / maxQuestion * 100;
            if (resultPercent == 100) {
                resultPhrase.textContent = "Parabéns você acertou todas."
            } else if (resultPercent >= 80){
                resultPhrase.textContent = "Parabéns você quase gabaritou."
            } else if (resultPercent >= 40) {
                resultPhrase.textContent = "Parabéns você acertou quase a metade."
            } else {
                  resultPhrase.textContent = "Continue estudando."
            }

        } 
    },1000)
}

function restartQuiz() {
    screenResults.classList.remove('active');
    screenStart.classList.add('active');
}