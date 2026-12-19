// DOM elements
const form = document.getElementById("gift-form");
const giftList = document.getElementById("gift-list");
const errorMessage = document.getElementById("error-message");

// Form submission handler
form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent default form submission behavior

    // Collect form values
    const kidName = document.getElementById("kid-name").value.trim();
    const kidsArea = document.getElementById("kids-area").value.trim();
    const giftRequest = document.getElementById("gift-request").value.trim();
    const giftPrice = document.getElementById("gift-price").value.trim();
    const behavior = document.querySelector('input[name="behavior"]:checked');

    // Validate inputs
    if (!kidName || !kidsArea || !giftRequest || !giftPrice || !behavior) {
        errorMessage.textContent = "Please fill out all fields and select behavior!";
        return;
    }

    if (isNaN(giftPrice) || giftPrice <= 0 || giftPrice > 1000) {
        errorMessage.textContent = "Gift price must be a number between 1 and 1000 SCC!";
        return;
    }

    // Clear error message
    errorMessage.textContent = "";

    // Create list item
    const listItem = document.createElement("li");

    // Create span for gift details
    const giftDetails = document.createElement("span");
    giftDetails.innerHTML = `
        <strong>Name:</strong> ${kidName}, 
        <strong>Area:</strong> ${kidsArea}, 
        <strong>Gift:</strong> ${giftRequest}, 
        <strong>Price:</strong> ${giftPrice} SCC, 
        <strong>Behavior:</strong> ${behavior.value}
    `;

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
        listItem.remove();
    });

    // Append gift details and delete button to list item
    listItem.appendChild(giftDetails);
    listItem.appendChild(deleteButton);

    // Add list item to the gift list
    giftList.appendChild(listItem);

    // Clear form inputs
    form.reset();
});
