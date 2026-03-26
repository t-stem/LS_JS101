console.log("Welcome to Calculator!");

const READLINE = require("readline-sync");

function prompt(stringInput) {
    console.log(`=> ${stringInput}`);
}

function invalidNumber (inputNumber) {
    return Number.isNaN(Number(inputNumber));
}

let number1;

do {
    prompt("What's the first number?");
    number1 = READLINE.question();
}
while (invalidNumber(number1) === true); 

prompt("What's the second number?");
let number2 = READLINE.question();
prompt("What operation would you like to perform?\n1) Add 2) Subtract 3) Multiply 4) Divide")
let operation = READLINE.question();
let output;

switch (operation) {
    case '1':
        output = Number(number1) + Number(number2);
        break;
    case '2': 
        output = Number(number1) - Number(number2);
        break
    case '3':
        output = Number(number1) * Number(number2);
        break
    case '4':
        output = Number(number1) / Number(number2);
        break
}

prompt(`The result is: ${output}`);

