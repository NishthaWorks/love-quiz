function checkAnswer() {
    let userAnswer = document.getElementById("answer").value.toLowerCase();
    let result = document.getElementById("result");

    if (userAnswer === "strawberry") {
        result.innerHTML = "Correct 💖 Unlocking...";
        
        setTimeout(() => {
            window.location.href = "quiz.html";
        }, 1500);
    } else {
        result.innerHTML = "Wrong answer 😏 Try again!";
    }
}