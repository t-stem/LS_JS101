console.log("Welcome to Calculator!");

// Ask the user for the first number.
const READLINE = require("readline-sync");

let number1 = READLINE.question("What's the first number?\n");

// Ask the user for the second number.
let number2 = READLINE.question("What's the second number?\n");

// Ask the user for an operation to perform.
let operation = READLINE.question("What operation would you like to perform?\n1) Add 2) Subtract 3) Multiply 4) Divide\n");

// Perform the operation on the two numbers.
let output;

if (operation === '1') {
    output = Number(number1) + Number(number2);
}
else if (operation === '2') {
    output = Number(number1) - Number(number2);
}
else if (operation === '3') {
    output = Number(number1) * Number(number2);
}
else if (operation === '4') {
    output = Number(number1) / Number(number2);
}

// Print the result to the terminal.
console.log(`The result is: ${output}`);

