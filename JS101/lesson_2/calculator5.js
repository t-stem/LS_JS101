console.log("Welcome to Calculator!");

const READLINE = require("readline-sync");

function prompt(stringInput) {
    console.log(`=> ${stringInput}`);
}

function invalidNumber (inputNumber) {
    return inputNumber.trimStart() === '' || Number.isNaN(Number(inputNumber));
}

let number1;
let number2;

do {
    prompt("What's the first number?");
    number1 = READLINE.question();
}
while (invalidNumber(number1) === true);

do {
prompt("What's the second number?");
number2 = READLINE.question();
}
while (invalidNumber(number2) === true);

let operation;
let allowedOperations = ['1', '2', '3', '4'];
while (!allowedOperations.includes(operation)) {
    prompt("What operation would you like to perform?\n1) Add 2) Subtract 3) Multiply 4) Divide");
    operation = READLINE.question();
}

let output;

switch (operation) {
    case '1':
        output = Number(number1) + Number(number2);
        break;
    case '2':
        output = Number(number1) - Number(number2);
        break;
    case '3':
        output = Number(number1) * Number(number2);
        break;
    case '4':
        output = Number(number1) / Number(number2);
        break;
}

prompt(`The result is: ${output}`);

