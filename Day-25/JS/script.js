// Select the counter elements
const display = document.querySelector("#display");

const addButton = document.querySelector("#addButton");

const subtractButton = document.querySelector("#subtractButton");

const resetButton = document.querySelector("#resetButton");

// Select the name preview elements
const namePreview = document.querySelector("#namePreview");

const preview = document.querySelector("#preview");

// Select the form elements
const form = document.querySelector("#signupForm");

const message = document.querySelector("#message");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");


// Keep the count in a variable
let count = 0;

// Function to add one
function addOne() {
    count++;
    display.textContent = count;
}

// Function to subtract one
function subtractOne() {
    count--;
    display.textContent = count;
}

// Function to reset the count
function resetCount() {
    count = 0;
    display.textContent = count;
}

// Listen for button clicks
addButton.addEventListener("click", addOne);

subtractButton.addEventListener("click", subtractOne);

resetButton.addEventListener("click", resetCount);



// Listen for typing in the name input
namePreview.addEventListener("input", function () {

    preview.textContent = "Hello, " + namePreview.value + "!";

});


// Listen for form submission
form.addEventListener("submit", function (event) {

    // Stop the page from reloading
    event.preventDefault();

    // Get the values entered by the user
    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    // Check the name and email
    if (name === "" || !email.includes("@")) {

        message.textContent = "Please enter your name and a valid email.";

        message.className = "error";

    } else {

        message.textContent = "Thanks, " + name + "! You are signed up.";

        message.className = "success";

        // Clear the form
        form.reset();
    }

});
