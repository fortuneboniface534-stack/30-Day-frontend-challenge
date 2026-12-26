// Print the first greeting message to the browser console
console.log("Hello, JavaScript!");

// Create variables about yourself (const for fixed values, let for changing values)
const name = "Fortunate Boniface";   // string
let age = 17;                 // number (change this to your real age)
const isStudent = true;       // boolean
const currentYear = 2026;     // number

// Check the data type of each variable using typeof
console.log(typeof name);      // string
console.log(typeof age);       // number
console.log(typeof isStudent); // boolean

// Print a greeting by joining text and a variable
console.log("Hello, " + name);

// Join text and variables using a template literal
const message = `My name is ${name}, I am ${age} years old, and student status is ${isStudent}.`;
console.log(message);

// Perform math using +, -, *, / and %
const birthYear = currentYear - age;
const nextYearAge = age + 1;
const ageInMonths = age * 12;
const halfAge = age / 2;
const remainderByTwo = age % 2;

// Print the math results to the console
console.log(`Estimated birth year: ${birthYear}`);
console.log(`Age next year (+): ${nextYearAge}`);
console.log(`Age in months (*): ${ageInMonths}`);
console.log(`Half of age (/): ${halfAge}`);
console.log(`Remainder when age is divided by 2 (%): ${remainderByTwo}`);

// Update the let variable and print the new value
age = age + 1;
console.log(`Updated age: ${age}`);