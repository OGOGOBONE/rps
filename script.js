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
    }
}

function getHumanChoice() {
    let humanChoice = window.prompt("Chose 'rock', 'paper', or 'scissors':");
    return humanChoice;
}

let humanScore = 0;
let computerScore = 0;

function youWin() {
    humanScore++;
    return "You Win!";
}

function youLose() {
    computerScore++;
    return "You Lose!";
}

function playGame() {
    function playRound(humanChoice, computerChoice) {
        console.log(humanChoice);
        console.log(computerChoice);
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
        }
    }
        return playRound(getHumanChoice().toLowerCase(), getComputerChoice());
}

console.log(playGame());
console.log(humanScore);
console.log(computerScore);

console.log(playGame());
console.log(humanScore);
console.log(computerScore);

console.log(playGame());
console.log(humanScore);
console.log(computerScore);

console.log(playGame());
console.log(humanScore);
console.log(computerScore);

console.log(playGame());
console.log(humanScore);
console.log(computerScore);
