
// Lab 4: Prompt Quizzer - A Quiz Game

// 1. Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Initialize score
    let score = 0;

    // 4. Loop through questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Handle Cancel
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // 6. Normalize input
        userAnswer = userAnswer.toLowerCase().trim();

        // 7. Check answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 8. Correct feedback
            alert("Correct Answer!");

        } else {

            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // 9. Display final score
    alert(
        "Quiz Completed!\nYour Final