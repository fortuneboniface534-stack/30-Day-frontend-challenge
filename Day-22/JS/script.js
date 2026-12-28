// 1. CREATING AN ARRAY

console.log("===== MY HOBBIES =====");

// An array stores multiple values in one variable.
let hobbies = [
    "Reading",
    "Football",
    "Coding",
    "Music",
    "Watching movies"
];

// Print the entire array.
console.log("My hobbies:", hobbies);

// Print the first item.
// Array positions start counting from 0.
console.log("First hobby:", hobbies[0]);

// Print the number of items in the array.
console.log("Number of hobbies:", hobbies.length);


// 2. CHANGING AN ARRAY

console.log("===== MODIFYING MY ARRAY =====");

// Add a new hobby to the end.
hobbies.push("Playing games");
console.log("After push():", hobbies);

// Remove the last hobby.
hobbies.pop();
console.log("After pop():", hobbies);

// Change the second hobby.
// Index 1 represents the second item.
hobbies[1] = "Basketball";
console.log("After changing an item:", hobbies);


// 3. FOR LOOP: NUMBERS 1 TO 10

console.log("===== NUMBERS 1 TO 10 =====");

// Start at 1 and continue until 10.
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 4. TIMES TABLE

console.log("===== TIMES TABLE OF 7 =====");

let number = 7;

// Print the multiplication table from 1 to 12.
for (let i = 1; i <= 12; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}


// 5. FOR...OF LOOP: DISPLAY ALL HOBBIES

console.log("===== MY HOBBIES USING FOR...OF =====");

// A for...of loop goes through each item in an array.
for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}


// 6. WHILE LOOP: COUNTDOWN

console.log("===== COUNTDOWN =====");

let countdown = 5;

// Continue while countdown is greater than 0.
while (countdown > 0) {
    console.log(countdown);

    // Reduce countdown by 1 each time.
    countdown--;
}

console.log("Go!");


// 7. ADD NUMBERS IN AN ARRAY

console.log("===== SUM OF NUMBERS =====");

let numbers = [10, 20, 30, 40, 50];

let total = 0;

// Go through each number and add it to total.
for (const num of numbers) {
    total += num;
}

console.log("Numbers:", numbers);
console.log("Total:", total);
