// ======================================
// 1. ARITHMETIC OPERATORS
// ======================================

// Arithmetic operators help us perform calculations.

console.log("===== ARITHMETIC OPERATORS =====");

let firstNumber = 20;
let secondNumber = 5;

// Addition
console.log("Addition:", firstNumber + secondNumber);

// Subtraction
console.log("Subtraction:", firstNumber - secondNumber);

// Multiplication
console.log("Multiplication:", firstNumber * secondNumber);

// Division
console.log("Division:", firstNumber / secondNumber);

// Modulus: gives the remainder after division
console.log("Modulus:", 10 % 3);

// Practising the += shortcut

let score = 10;

score += 5; // Same as score = score + 5

console.log("Score after += 5:", score);

// Practising the ++ shortcut

let count = 1;

count++; // Increases count by 1

console.log("Count after ++:", count);

// ======================================
// 2. COMPARISON OPERATORS
// ======================================

// Comparison operators compare two values.
// They return either true or false.

console.log("===== COMPARISON OPERATORS =====");

let numberA = 10;
let numberB = 5;

console.log("Greater than:", numberA > numberB);

console.log("Less than:", numberA < numberB);

console.log("Greater than or equal:", numberA >= numberB);

console.log("Less than or equal:", numberA <= numberB);

console.log("Strict equality:", numberA === numberB);

console.log("Not equal:", numberA !== numberB);

// ======================================
// 3. VOTING CHECKER
// ======================================

// prompt() asks the user to enter their age.
// It returns the answer as text.

console.log("===== VOTING CHECKER =====");

const ageInput = prompt("Enter your age:");

// Check whether the user left the answer empty
// or pressed Cancel.

if (ageInput === null || ageInput.trim() === "") {

    console.log("Please enter your age.");

} else {

    // Number() converts the text into a number.
    const age = Number(ageInput);

    // Check that the entered age is a valid number.
    if (Number.isNaN(age) || age < 0) {

        console.log("Please enter a valid age.");

    } else if (age >= 18) {

        console.log("You are eligible to vote.");

    } else {

        console.log("You are too young to vote.");

    }
}

// ======================================
// 4. GRADE PROGRAM
// ======================================

// Ask the user to enter their examination score.

console.log("===== GRADE PROGRAM =====");

const scoreInput = prompt("Enter your examination score:");

// Check for an empty answer or Cancel.

if (scoreInput === null || scoreInput.trim() === "") {

    console.log("Please enter your score.");

} else {

    // Convert the entered score into a number.
    const examScore = Number(scoreInput);

    // Check that the score is valid.
    if (Number.isNaN(examScore) || examScore < 0 || examScore > 100) {

        console.log("Enter a valid score between 0 and 100.");

    } else if (examScore >= 70) {

        console.log("Grade A");

    } else if (examScore >= 60) {

        console.log("Grade B");

    } else if (examScore >= 50) {

        console.log("Grade C");

    } else if (examScore >= 45) {

        console.log("Grade D");

    } else {

        console.log("Grade F");

    }
}

// ======================================
// 5. LOGICAL OPERATORS
// ======================================

// Logical operators combine or reverse conditions.

console.log("===== LOGICAL OPERATORS =====");

// A. AND OPERATOR (&&)

// Both the username AND password must be correct.

const correctUsername = "fortune";
const correctPassword = "12345";

const username = prompt("Enter your username:");
const password = prompt("Enter your password:");

if (username === correctUsername && password === correctPassword) {

    console.log("Login successful.");

} else {

    console.log("Incorrect username or password.");

}

// B. OR OPERATOR (||)

// A day is a weekend if it is Saturday OR Sunday.

const day = prompt("Enter a day of the week:");

if (day !== null &&
    (day.trim().toLowerCase() === "saturday" ||
     day.trim().toLowerCase() === "sunday")) {

    console.log("It is the weekend.");

} else if (day === null || day.trim() === "") {

    console.log("Please enter a day.");

} else {

    console.log("It is a weekday.");

}

// C. NOT OPERATOR (!)

// The NOT operator changes true to false
// and false to true.

let isRaining = true;

console.log("Is it raining?", isRaining);

console.log("Is it NOT raining?", !isRaining);