const startbtn=document.querySelector('#start-btn')
const quizbox=document.querySelector("#quiz-box")
const questionelement=document.querySelector("#Question")
const answersbuttons=document.querySelector("#answer-buttons")
const result=document.querySelector("#result")
const nextbtn=document.querySelector("#next-btn")
const answeroptions=document.querySelectorAll(".answer-btn")




const questions = [
    {
        question: "Which language is used for web development?",
        answers: [
            "Python",
            "JavaScript",
            "C++",
            "Java"
        ],
        correct: 1
    },

    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            "<p>",
            "<h1>",
            "<a>",
            "<div>"
        ],
        correct: 2
    },

    {
        question: "Which CSS property changes text color?",
        answers: [
            "background",
            "font-size",
            "color",
            "margin"
        ],
        correct: 2
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: [
            "var",
            "int",
            "string",
            "float"
        ],
        correct: 0
    }
];


let currentquestionindex=0
let score=0

startbtn.addEventListener("click",()=>{
    startbtn.style.display="none"
    quizbox.style.display="block"

    displayquestions()
})

function displayquestions(){

    let currentquestion = questions[currentquestionindex];

    questionelement.textContent = currentquestion.question;

    answeroptions.forEach((button,index)=>{

        button.textContent = currentquestion.answers[index];

        button.disabled = false;

        // Remove previous question colours
        button.classList.remove("correct", "incorrect");

    });

    nextbtn.style.display = "none";

    result.textContent = "";
}

answeroptions.forEach((button, index) => {
    button.addEventListener("click", () => {

        let currentquestion = questions[currentquestionindex];

        if (index === currentquestion.correct) {

            score++;
            result.textContent = "Correct Answer!";

            // Make selected button green
            button.classList.add("correct");

        } else {

            result.textContent = "Wrong Answer!";

            // Make selected button red
            button.classList.add("incorrect");

            // Show the actual correct answer in green
            answeroptions[currentquestion.correct].classList.add("correct");
        }

        // Disable all buttons
        answeroptions.forEach((button) => {
            button.disabled = true;
        });

        nextbtn.style.display = "block";
    });
});


nextbtn.addEventListener("click", () => {

    currentquestionindex++;

    if (currentquestionindex < questions.length) {

        displayquestions();

    }
    else {

        quizbox.style.display = "none";

        nextbtn.style.display = "none";

        result.textContent = "Quiz Completed! Your Score: " + score + "/" + questions.length;

    }

});
