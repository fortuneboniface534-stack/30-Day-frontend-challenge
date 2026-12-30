console.log("===== SELECTING ELEMENTS =====");

const heading = document.querySelector("h1");

const paragraph = document.querySelector("#description");

const button = document.querySelector("#moodButton");

const list = document.querySelector("#activityList");

const image = document.querySelector("#myImage");

console.log(heading);
console.log(paragraph);
console.log(button);
console.log(list);
console.log(image);


console.log("===== CHANGING HEADING =====");

// Change the heading text.
heading.textContent = "Hello from JavaScript";

// Change the heading colour directly.
heading.style.color = "teal";

// Use a CSS class to style the heading.
heading.classList.add("highlight");


console.log("===== CLASS LIST =====");

// Add the highlight class to the paragraph.
paragraph.classList.add("highlight");

// Toggle the highlight class off and on.
paragraph.classList.toggle("highlight");

// Remove the highlight class.
paragraph.classList.remove("highlight");



console.log("===== CHANGING IMAGE =====");

// Change the image source.
image.setAttribute(
    "src",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
);

// Change the alternative text.
image.setAttribute(
    "alt",
    "Laptop showing a programming workspace"
);



console.log("===== CREATING NEW ELEMENT =====");

// Create a new list item.
const newItem = document.createElement("li");

// Give the new item some text.
newItem.textContent = "Learning JavaScript DOM";

// Add it to the existing list.
list.append(newItem);



console.log("===== MOOD CHANGER =====");

function changeMood() {

    // Change the heading.
    heading.textContent = "Today feels bright!";

    // Change the page background.
    document.body.classList.add("happy-mood");

    // Update the button text.
    button.textContent = "Mood Changed!";
}

// Run the function.
changeMood();
