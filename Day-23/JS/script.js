console.log("===== GREETING FUNCTION =====");

// Create a function called greet.
// name is the parameter.
function greet(name = "friend") {
    return `Hello, ${name}!`;
}

// Call the function with different names.
console.log(greet("Fortunate"));
console.log(greet("Victor"));

// Call the function without an argument.
console.log(greet());


console.log("===== ADDITION FUNCTION =====");

function add(a, b) {
    return a + b;
}

// Store the returned result in a variable.
let sum = add(20, 30);

// Display the result.
console.log("The sum is:", sum);


console.log("===== DISCOUNT CALCULATOR =====");

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

let finalPrice = calculateDiscount(5000, 10);

console.log("Original price: ₦5000");
console.log("Discount: 10%");
console.log("Final price: ₦", finalPrice);


console.log("===== ADULT CHECKER =====");

function isAdult(age) {
    return age >= 18;
}

let age = 17;

if (isAdult(age)) {
    console.log("You are an adult.");
} else {
    console.log("You are not yet an adult.");
}


console.log("===== ARROW FUNCTION =====");

const addArrow = (a, b) => a + b;

let arrowResult = addArrow(15, 25);

console.log("Arrow function result:", arrowResult);


console.log("===== FUNCTION SCOPE =====");

function showMessage() {
    let secretMessage = "I am inside the function.";

    console.log(secretMessage);
}

showMessage();

// This next line intentionally demonstrates an error.
console.log(secretMessage);
