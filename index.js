// Initial values of scores to track the winrate later:
let humanScore = 0;
let computerScore = 0;

// Simple random number generator function
// returns 0-2:
function getRandomNum() {
    return Math.floor(Math.random() * 3);
}

// Computer's choice logic function uses the random number generator
// returns one of the three strings:
function getCompChoice() {
    let num = getRandomNum();

    if(num == 0) {
        return 'rock';
    } else if(num == 1) {
        return 'paper';
    } else {
        return 'scissors';
    }
}
// test Computer's choice logic
// console.log(getCompChoice());

// Human's choice is returning user's input:
function getHumanChoice() {
    let choice = prompt('What is your choice?');
    return choice.toLowerCase();
}
// test Human's choice logic
// console.log(getHumanChoice());

// Singular round of the game logic
// compares player's input value and computer's randomly generated choice
// returns two strings with the winner information and updated scores:
function playRound(humanChoice, compChoice) {
    if(humanChoice == compChoice) {
        console.log('It\'s a tie!');
    } else if(humanChoice == 'rock' && compChoice == 'paper') {
        console.log(`You lose! ${humanChoice} beats ${compChoice}!`)
        return `Your score is ${humanScore}, Computer score is ${computerScore+=1}`;
    } else if(humanChoice == 'paper' && compChoice == 'scissors') {
        console.log(`You lose! ${humanChoice} beats ${compChoice}!`);
        return `Your score is ${humanScore}, Computer score is ${computerScore+=1}`;
    } else if(humanChoice == 'scissors' && compChoice == 'rock') {
        console.log(`You lose! ${humanChoice} beats ${compChoice}!`);
        return `Your score is ${humanScore}, Computer score is ${computerScore+=1}`;
    } else {
        console.log(`You\'ve won! ${humanChoice} beats ${compChoice}!`);
        return `Your score is ${humanScore+=1}, Computer score is ${computerScore}`;
    }
}
// test Singular Round logic
console.log(playRound(getHumanChoice(), getCompChoice()));