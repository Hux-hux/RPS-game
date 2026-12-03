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



// Sequence of games logic
// contains singular round logic and score updater
// loops though the set amount of rounds, returning the apdated scores each time:
function playGame() {
    // Determines how many rounds the game will be played:
    let numOfRounds = 5;

    // Initial values of scores to track the winrate later:
    let humanScore = 0;
    let computerScore = 0;

    // Singular round of the game logic
    // compares player's input value and computer's randomly generated choice
    // returns two strings with the winner information and updated scores:
    function playRound(humanChoice, compChoice) {
        if(humanChoice == compChoice) {
            console.log('It\'s a tie!');
        } else if(humanChoice == 'rock' && compChoice == 'paper') {
            console.log(`You lose, ${compChoice} beats ${humanChoice}!`)
            return computerScore+=1;
        } else if(humanChoice == 'paper' && compChoice == 'scissors') {
            console.log(`You lose, ${compChoice} beat ${humanChoice}!`);
            return computerScore+=1;
        } else if(humanChoice == 'scissors' && compChoice == 'rock') {
            console.log(`You lose, ${compChoice} beats ${humanChoice}!`);
            return computerScore+=1;
        } else {
            console.log(`You\'ve won, ${humanChoice} beat${humanChoice == 'scissors' ? '' : 's'} ${compChoice}!`);
            return humanScore+=1;
        }
    }
    // test Singular Round logic
    // console.log(playRound(getHumanChoice(), getCompChoice()));

    // Section that loops though the chosen amount of rounds
    // returns the score:
    for(let i = 0; i < numOfRounds; i++) {
        playRound(getHumanChoice(), getCompChoice());
        console.log(`Your score: ${humanScore}, computer score: ${computerScore}`);
    }
}
// test Game logic:
// console.log(playGame(getHumanChoice(), getCompChoice()));
