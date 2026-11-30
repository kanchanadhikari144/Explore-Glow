
const questions = [
    {
        inputId: "answer1",
        answers: ["hyaluronic acid", "hyaluronic"]
    },
    {
        inputId: "answer2",
        answers: ["airplane", "plane", "aircraft"]
    },
    {
        inputId: "answer3",
        answers: ["avocado"]
    }
];

const checkButton = document.querySelector("#check-quiz");
const quizResult = document.querySelector("#quiz-result");

// This function checks the answers and calculates the score.
function checkAnswers() {
    let score = 0;
    let unanswered = 0;
    let feedback = "";

    for (let i = 0; i < questions.length; i++) {
        const question = questions[i];
        const answerInput = document.querySelector("#" + question.inputId);
        const userAnswer = answerInput.value.trim().toLowerCase();

        if (userAnswer === "") {
            unanswered++;
            feedback += "Question " + (i + 1) + ": Unanswered. Please enter an answer.\n";
        } 
        else if (question.answers.includes(userAnswer)) {
            score++;
            feedback += "Question " + (i + 1) + ": Correct!\n";
        } 
        else {
            feedback += "Question " + (i + 1) + ": Incorrect. Try again!\n";
        }
    }

    feedback += "\nYour score: " + score + " out of " + questions.length;
    feedback += "\nUnanswered questions: " + unanswered;

    quizResult.textContent = feedback;
}

// This event listener checks the quiz when the button is clicked.
checkButton.addEventListener("click", checkAnswers);
