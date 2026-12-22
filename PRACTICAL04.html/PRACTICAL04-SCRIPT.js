// Get input values
function getNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    return [a, b];
}

// Addition
function addition() {
    let [a, b] = getNumbers();
    showResult(a + b);
}

// Subtraction
function subtraction() {
    let [a, b] = getNumbers();
    showResult(a - b);
}

// Multiplication
function multiplication() {
    let [a, b] = getNumbers();
    showResult(a * b);
}

// Division
function division() {
    let [a, b] = getNumbers();

    if (b === 0) {
        showResult("Cannot divide by zero!");
    } else {
        showResult(a / b);
    }
}

// Display result
function showResult(answer) {
    document.getElementById("result").innerText =
        "Result: " + answer;
}

// Button click events
document.getElementById("add")
    .addEventListener("click", addition);

document.getElementById("subtract")
    .addEventListener("click", subtraction);

document.getElementById("multiply")
    .addEventListener("click", multiplication);

document.getElementById("divide")
    .addEventListener("click", division);