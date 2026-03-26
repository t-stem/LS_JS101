const readlineSync = require("readline-sync");
const VALID_CHOICES = Object.freeze(["rock", "paper", "scissors"]);
const VALID_ANSWERS = Object.freeze(["Yes", "yes", "y", "No", "no", "n"]);

function prompt(message) {
    console.log(`=> ${message}`);
}

function validateInput(chosenInput) {
    return !VALID_CHOICES.includes(chosenInput);
}

function getInput() {
    let chosenValue;

    do {
        prompt(`Choose one: ${VALID_CHOICES.join(", ")}`);
        chosenValue = readlineSync.question();
        if (validateInput(chosenValue)) {
            prompt("That's not a valid choice.");
        }
    }
    while (validateInput(chosenValue));

    return chosenValue;
}

function displayWinner (userChoice, computerChoice) {
    if ((userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")) {
        prompt("You win!");
    } else if ((computerChoice === "rock" && userChoice === "scissors") ||
    (computerChoice === "paper" && userChoice === "rock") ||
    (computerChoice === "scissors" && userChoice === "paper")) {
        prompt("Computer wins!");
    } else {
        prompt("It's a tie");
    }
}

function validateAnswer(chosenAnswer) {
    return !VALID_ANSWERS.includes(chosenAnswer);
}

while (true) {
    let playerChoice = getInput();
    let randomIndex = Math.floor(Math.random() * (VALID_CHOICES.length));
    let opponentChoice = VALID_CHOICES[randomIndex];

    prompt(`You chose ${playerChoice}, computer chose ${opponentChoice}`);

    displayWinner(playerChoice, opponentChoice);

    let answer;
    do {
        prompt("Do you want to play again (y/n)?");
        answer = readlineSync.question();
        if (validateAnswer(answer)) {
            prompt("That's not a valid answer");
        }
    }
    while (validateAnswer(answer));

    if (VALID_ANSWERS.slice(3, 6).includes(answer)) break;
}