let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const drawGame = () => {
    msg.innerText = "Game was draw! Play Again.";
    msg.style.backgroundColor = "#F6D4BA "
    msg.style.color = "black";
};

const genCompChoices = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const showWinner = (userWin, userChoice,compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! "Your ${userChoice} beats ${compChoice}."`;
        msg.style.backgroundColor = "#EE4266";
        msg.style.color = "black";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose. "Computer ${compChoice} beats ${userChoice}."`
        msg.style.backgroundColor = "#F3B391";
        msg.style.color = "black";
    }
}

const playGame = (userChoice) => {
    const compChoice = genCompChoices();
    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice==="paper"){
          userWin = compChoice === "scissors" ? false : true;            
        } else {
          userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})