const question = [
    {
        question : "What is the capital of Nepal?",
        option : ["Butwal", "Kathmandu", "Pokhara", "Chitwan"],
        answer : "Kathmandu"
    },
    {
        question : "Which language is mostly used for web development?",
        option : ["Python", "C++", "JavaScript", "Ruby on Rails"],
        answer : "JavaScript"
    },
    {
        question : "What is the height of Mount Everest?",
        option : ["8848m", "8850m", "8800m", "8830m"],
        answer : "8848m"
    }
];

let score = 0;
let currentIndex = 0;

// getting access to all elements from HTML 
const questionText = document.getElementById("question-for-you");
const optionDiv = document.getElementById("options");
const nextButton = document.getElementById("next-btn");

// function to show a question 
function showQuestion () {
    let q = question[currentIndex];
    questionText.innerText = q.question;

    // clear the old options 
    optionDiv.innerHTML = "";

    // create new option buttons
    q.option.forEach(option =>{
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("btn", "btn-outline-dark", "m-1");

        // check the answer when clicked
        btn.onclick = () => checkAnswer(btn, q.answer);

        optionDiv.appendChild(btn);
    });

    // hide the next button until an answer is clicked
    nextButton.style.display = "none";
}

// handling the answer checking
function checkAnswer(selectedBtn, correctAnswer){
    const allButtons = optionDiv.querySelectorAll("button");

    allButtons.forEach(btn=>{
        if(btn.innerText === correctAnswer){
            btn.classList.add("btn-success");
        } else {
            btn.classList.add("btn-danger");
        }
        btn.disabled = true; // lock buttons
    });

    if(selectedBtn.innerText === correctAnswer){
        score++;
    }

    // show next button after answering
    nextButton.style.display = "block";
}

// handle next button
nextButton.onclick = () =>{
    currentIndex++;
    if(currentIndex < question.length){
        showQuestion();
    } else {
        showScore();
    }
};

// show final score 
function showScore () {
    questionText.innerText = `You scored ${score} out of ${question.length}`;
    optionDiv.innerHTML = "";
    nextButton.innerText = "Play Again";
    nextButton.style.display = "block";

    nextButton.onclick = () =>{
        score = 0;
        currentIndex = 0;
        nextButton.innerText = "Next Question";
        showQuestion();
    }
}

// start the quiz
showQuestion();
