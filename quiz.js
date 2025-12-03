// Function to check the user's answer
function checkAnswer() {
    // Correct answer
    const correctAnswer = "4";

    // Get selected radio choice
    const selectedOption = document.querySelector('input[name="quiz"]:checked');

    // If no option is selected, do nothing (optional)
    if (!selectedOption) return;

    const userAnswer = selectedOption.value;

    // Compare answers and give feedback
    const feedback = document.getElementById("feedback");

    if (userAnswer === correctAnswer) {
        feedback.textContent = "Correct! Well done.";
    } else {
        feedback.textContent = "That's incorrect. Try again!";
    }
}

// Add event listener to the submit button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
