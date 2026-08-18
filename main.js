let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let currentInput = "";
let previousInput = "";
let operator = ""; 
let justCalculated = false;

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        let value = button.textContent;

        if (value === "." || !isNaN(value)) {
            if (justCalculated) {
                currentInput = "";
                justCalculated = false;
            }
            currentInput += value;
            display.value = currentInput;
            return;
        }

        if (value === "AC") {
            currentInput = "";
            previousInput = "";
            operator = "";
            justCalculated = false;
            display.value = "0";
            return;
        }

        if (value === "DEL") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
            return;
        }

        if (value === "=") {
            if (previousInput === "" || currentInput === "") {
                return;
            }

            let num1 = parseFloat(previousInput);
            let num2 = parseFloat(currentInput);
            let result;

            if (operator === "+") {
                result = num1 + num2;
            } else if (operator === "-") {
                result = num1 - num2;
            } else if (operator === "×") {
                result = num1 * num2;
            } else if (operator === "/") {
                result = num1 / num2;
            } 
            // Homework Part
            if (operator === "%") {
                result = num1 % num2;
            }

            display.value = result;
            currentInput = result.toString();
            previousInput = "";
            operator = "";
            justCalculated = true;
            return;
        }

        if (currentInput === "") {
            return;
        }
        previousInput = currentInput;
        currentInput = "";
        operator = value;
        justCalculated = false;

    });
});

// The error was in carecters that was showing undefined with ubtraction. We had deffrent characters in HTML and JS.