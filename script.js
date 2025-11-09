function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    if (computerChoice === 0) {
        return "rock";
    } else if (computerChoice === 1) {
        return "paper";
    } else if (computerChoice === 2) {
        return "scissors";
    } else {
        return "nuke";
    };
};

let humanScore = 0;
let computerScore = 0;

function youWin() {
    humanScore++;
    scoreDisplay.textContent = `Current score: You - ${humanScore} Computer - ${computerScore}`;
    if (humanScore === 5) {
        alert(`You Win! Final score: You - ${humanScore} Computer - ${computerScore}`);
        location.reload();
    };
};

function youLose() {
    computerScore++;
    scoreDisplay.textContent = `Current score: You - ${humanScore} Computer - ${computerScore}`;
    if (computerScore === 5) {
        alert(`You Lose! Final score: You - ${humanScore} Computer - ${computerScore}`);
        location.reload();
    };
};

function playRound(humanChoice, computerChoice) {
    const li = document.createElement("li");
    li.textContent = `You chose ${humanChoice}, the Computer chose ${computerChoice}`;
    rndCntr.appendChild(li);
    if (humanChoice === "rock" && computerChoice === "scissors") {
        return youWin();
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        return youWin();
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        return youWin();
    } else if (humanChoice == computerChoice) {
        return "Draw!";
    } else {
        return youLose();
    };
};

const body = document.querySelector("body");

let rockButton = document.createElement("button");
rockButton.textContent = "Rock";
rockButton.id = "Rock";
body.appendChild(rockButton);
rockButton = document.getElementById("Rock");
rockButton.addEventListener("click", () => playRound("rock", getComputerChoice()));

let paperButton = document.createElement("button");
paperButton.textContent = "Paper";
paperButton.id = "Paper";
body.appendChild(paperButton);
paperButton = document.getElementById("Paper");
paperButton.addEventListener("click", () => playRound("paper", getComputerChoice()));

let scissorsButton = document.createElement("button");
scissorsButton.textContent = "Scissors";
scissorsButton.id = "Scissors";
body.appendChild(scissorsButton);
scissorsButton = document.getElementById("Scissors");
scissorsButton.addEventListener("click", () => playRound("scissors", getComputerChoice()));

const scoreDisplay = document.createElement("div");
scoreDisplay.textContent = `Current score: You - ${humanScore} Computer - ${computerScore}`;
body.appendChild(scoreDisplay);

const computerPicked = document.createElement("div");
body.appendChild(computerPicked);

let rndCntr = document.createElement("ul");
rndCntr.style.listStyleType = "none";
rndCntr.id = "rndCntr";
body.appendChild(rndCntr);

alert("Welcome to Rock, Paper, Scissors... First to 5 points wins!");