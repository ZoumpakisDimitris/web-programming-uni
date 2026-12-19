function calculateSquareArea(side) {
    const area = side * side;
    displayResult(`The area of the garden square is ${area} square units.`);
}

function calculateRectangleArea(length, width) {
    const area = length * width;
    displayResult(`The area of the tower's rectangular base is ${area} square units.`);
}

function calculateCircleArea(radius) {
    const area = Math.PI * radius * radius;
    displayResult(`The area of the circular lake is ${area.toFixed(2)} square units.`);
}

function calculateTriangleArea(base, height) {
    const area = 0.5 * base * height;
    displayResult(`The area of the triangular cave entrance is ${area} square units.`);
}

function displayResult(message) {
    const resultElement = document.getElementById("result");
    resultElement.innerText = message;

    // Scroll the result section into view
    document.getElementById("result-display").scrollIntoView({
        behavior: "smooth", // Smooth scrolling
        block: "center"     // Centers the result in the viewport
    });
}
