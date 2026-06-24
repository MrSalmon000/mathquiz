let score = 0;
let timeLeft = 60;
let correctAnswer;

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const restartBtn = document.getElementById("restart");

function generateQuestion() {

    let num1 = Math.floor(Math.random()*20)+1;
    let num2 = Math.floor(Math.random()*20)+1;

    let operators = ["+","-","*","/"];
    let op = operators[Math.floor(Math.random()*4)];

    switch(op){
        case "+":
            correctAnswer = num1 + num2;
            break;

        case "-":
            correctAnswer = num1 - num2;
            break;

        case "*":
            correctAnswer = num1 * num2;
            break;

        case "/":
            correctAnswer = num1;
            num2 = Math.floor(Math.random()*10)+1;
            num1 = correctAnswer * num2;
            correctAnswer = num1 / num2;
            break;
    }

    questionEl.textContent =
        `${num1} ${op} ${num2} = ?`;

    let answers = [correctAnswer];

    while(answers.length < 4){
        let wrong =
            correctAnswer +
            Math.floor(Math.random()*15)-7;

        if(!answers.includes(wrong)){
            answers.push(wrong);
        }
    }

    answers.sort(()=>Math.random()-0.5);

    options.forEach((btn,index)=>{
        btn.textContent = answers[index];

        btn.onclick = () => {

            if(Number(btn.textContent) === correctAnswer){
                score++;
                scoreEl.textContent =
                    "Score: " + score;
            }

            generateQuestion();
        };
    });
}

function startTimer(){

    let timer = setInterval(()=>{

        timeLeft--;

        timerEl.textContent =
            "Time: " + timeLeft;

        if(timeLeft <= 0){

            clearInterval(timer);

            questionEl.textContent =
                "Game Over! Score = " + score;

            options.forEach(btn=>{
                btn.disabled = true;
            });

            restartBtn.style.display = "block";
        }

    },1000);
}

restartBtn.onclick = ()=>{

    location.reload();
};

generateQuestion();
startTimer();