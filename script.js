
// Select the display
const display = document.getElementById("display");

// Select all buttons
const buttons = document.querySelectorAll(".btn");

// Add click event to every button
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the button value
        const value = button.textContent;

        // If C is clicked, clear display
        if (value === "C") {
            display.value = "";
        }

        // If = is clicked, calculate result
        else if (value === "=") {
            display.value = eval(display.value);
        }

        // Otherwise add value to display
        else {
            display.value += value;
        }

    });

});
