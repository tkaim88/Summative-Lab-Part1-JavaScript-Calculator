//  Calculator Program

// array used to store all calculations
let history = [];

// function to save each calculation to history
// takes two numbers, operand, and result
function saveToHistory(num1, num2, operand, result) {
  let record = {
    number1: num1,     // first number
    number2: num2,     // second number
    operator: operand, // operation used (+, -, *, /)
    answer: result     // result of calculation
  };

  // add the record to the history array
  history.push(record);
}


// function to add two numbers
function add(a, b) {
  let result = a + b; // perform addition
  saveToHistory(a, b, "+", result); // store in history
  return result; // return answer
}


// function to subtract two numbers
function subtract(a, b) {
  let result = a - b; // perform subtraction
  saveToHistory(a, b, "-", result); // store in history
  return result;
}


// function to multiply two numbers
function multiply(a, b) {
  let result = a * b; // perform multiplication
  saveToHistory(a, b, "*", result); // store in history
  return result;
}


// function to divide two numbers
// checks for division by zero
function divide(a, b) {
  if (b === 0) {
    console.log("cannot divide by zero"); // error message
    return null; // stop function
  }

  let result = a / b; // perform division
  saveToHistory(a, b, "/", result); // store in history
  return result;
}


// function to display all calculations
function showHistory() {
  // check if history is empty
  if (history.length === 0) {
    console.log("no calculations yet");
  } else {
    console.log("calculation history:");

    // loop through history and print each calculation
    for (let i = 0; i < history.length; i++) {
      let h = history[i];

      console.log(
        h.number1 + " " + h.operator + " " + h.number2 + " = " + h.answer
      );
    }
  }
}


// Testing the program

// perform different operations
console.log(add(2, 3));        // addition
console.log(subtract(10, 5));  // subtraction
console.log(multiply(4, 6));   // multiplication
console.log(divide(20, 4));    // division
console.log(divide(5, 0));     // test divide by zero

// display all stored calculations
showHistory();