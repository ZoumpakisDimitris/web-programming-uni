// Select elements
const circle = document.getElementById('circle');
const square = document.getElementById('square');
const changeColorsBtn = document.getElementById('changeColors');
const toggleAnimationsBtn = document.getElementById('toggleAnimations');

// Initial state for pause/resume
let isPaused = false;

// Change Colors Function
changeColorsBtn.addEventListener('click', () => {
    // Toggle the background colors of the shapes
    if (circle.style.backgroundColor === 'red') {
        circle.style.backgroundColor = 'green';
    } else {
        circle.style.backgroundColor = 'red';
    }

    if (square.style.backgroundColor === 'blue') {
        square.style.backgroundColor = 'orange';
    } else {
        square.style.backgroundColor = 'blue';
    }
});

// Pause/Resume Animations Function
toggleAnimationsBtn.addEventListener('click', () => {
    if (isPaused) {
        // Resume animations
        circle.style.animationPlayState = 'running';
        square.style.animationPlayState = 'running';
    } else {
        // Pause animations
        circle.style.animationPlayState = 'paused';
        square.style.animationPlayState = 'paused';
    }
    isPaused = !isPaused; // Toggle the paused state
});
