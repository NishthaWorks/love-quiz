let score = 0;
let currentQuestion = 0;

let questions = [

{
question: "If she is an overthinker, what does she want from you?",
options: [
{ text: "Understand her", points: 10 },
{ text: "Listen to her", points: 5 },
{ text: "Reassure her", points: 5 },
{ text: "Leave and give space", points: 5 }
]
},

{
question: "If something goes wrong between you two, what does Nishtha feel?",
options: [
{ text: "She is happy", points: 5 },
{ text: "She wants you to console her", points: 5 },
{ text: "Everything feels useless and effortless", points: 10 },
{ text: "She doesn’t care", points: 5 }
]
},

{
question: "What is a turn off for her?",
options: [
{ text: "Making fun of her always", points: 5 },
{ text: "Inconsistency in efforts", points: 10 },
{ text: "Touching her all the time", points: 5 },
{ text: "Unhygienic", points: 5 }
]
},

{
question: "What does Nishtha like the most?",
options: [
{ text: "You being lovey-dovey", points: 5 },
{ text: "Cafe hopping", points: 5 },
{ text: "Giving time to her", points: 5 },
{ text: "All of the above", points: 10 }
]
},

{
question: "If not an engineer, what would she be?",
options: [
{ text: "Pilot", points: 5 },
{ text: "Model", points: 10 },
{ text: "Creator", points: 5 },
{ text: "Dance choreographer", points: 5 }
]
},

{
question: "If she becomes a model, which field?",
options: [
{ text: "Portfolio shoot", points: 5 },
{ text: "Casting model", points: 5 },
{ text: "Runway", points: 10 },
{ text: "Photoshoot", points: 5 }
]
},

{
question: "Who is Nishtha’s priority?",
options: [
{ text: "Career", points: 5 },
{ text: "Self healing", points: 5 },
{ text: "Staying happy", points: 5 },
{ text: "Aaryan", points: 10 }
]
},

{
question: "Think like Nishtha: what would Aaryan choose?",
options: [
{ text: "Be rich", points: 10 },
{ text: "Be famous", points: 5 }
]
},

{
question: "What brings him the most pleasure? (Think Nishtha POV)",
options: [
{ text: "Sex", points: 5 },
{ text: "Obsessed with sex", points: 5 },
{ text: "All black outfits", points: 5 },
{ text: "Being with me", points: 10 }
]
},

{
question: "Does Nishtha have high expectations?",
options: [
{ text: "Yes", points: 10 },
{ text: "No", points: 5 }
]
},

{
question: "Sammy Sosa bill in Versova?",
options: [
{ text: "1550", points: 5 },
{ text: "1240", points: 5 },
{ text: "1350", points: 5 },
{ text: "1440", points: 10 }
]
},

{
question: "On her last day of college, what is she scared of?",
options: [
{ text: "No internship", points: 5 },
{ text: "No work", points: 5 },
{ text: "You being busy", points: 5 },
{ text: "Things will change", points: 10 }
]
}

];

function updateHearts() {
let hearts = "";
let count = Math.floor(score / 10);

for (let i = 0; i < count; i++) {
hearts += "❤️";
}

document.getElementById("score").innerText = hearts || "🤍";
}

function updateTracker() {
let boy = document.getElementById("boy");
let progress = (score / 120) * 100;
boy.style.left = progress + "%";
}

function loadQuestion() {
let q = questions[currentQuestion];

document.getElementById("question").innerText = q.question;

let optionsDiv = document.getElementById("options");
optionsDiv.innerHTML = "";

q.options.forEach(option => {
let btn = document.createElement("button");
btn.innerText = option.text;

btn.onclick = () => {
score += option.points;

updateHearts();
updateTracker();

currentQuestion++;

if (currentQuestion < questions.length) {
loadQuestion();
} else {
showResult();
}
};

optionsDiv.appendChild(btn);
});
}

function showResult() {
let resultText = "";

if (score < 60) {
resultText = "You just like her 😏";
} else if (score < 100) {
resultText = "You love her ❤️";
} else {
resultText = "You are made for her 💖🔥";
}

document.getElementById("question").innerText = resultText;
document.getElementById("options").innerHTML = "";
document.getElementById("score").innerText = "Final Score: " + score + " 💖";
}

loadQuestion();
updateHearts();
updateTracker();