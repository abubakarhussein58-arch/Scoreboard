const nameInput = document.getElementById("nameInput");
const startButton = document.getElementById("startButton");
const gameButton = document.getElementById("gameButton");
const saveButton = document.getElementById("saveButton");

const scoreText = document.getElementById("scoreText");
const timeText = document.getElementById("timeText");
const finalScoreText = document.getElementById("finalScoreText");
const messageText = document.getElementById("messageText");
const scoreboardList = document.getElementById("scoreboardList");

let score = 0;
let time = 60;
let gameOn = false;
let timer;

startButton.addEventListener("click", startGame);
gameButton.addEventListener("click", addScore);
saveButton.addEventListener("click", saveScore);

function startGame() {
    if (nameInput.value == "") {
        messageText.innerText = "Write your name first.";
        return;
    }

    clearInterval(timer);

    score = 0;
    time = 60;
    gameOn = true;

    scoreText.innerText = score;
    timeText.innerText = time;
    finalScoreText.innerText = "";
    messageText.innerText = "";

    gameButton.style.display = "inline";
    saveButton.style.display = "none";

    timer = setInterval(countDown, 1000);
}

function countDown() {
    time = time - 1;

    if (time <= 0) {
        time = 0;
        timeText.innerText = time;
        endGame();
    } else {
        timeText.innerText = time;
    }
}

function addScore() {
    if (gameOn == true) {
        score = score + 1;
        scoreText.innerText = score;
    }
}

function endGame() {
    gameOn = false;
    clearInterval(timer);

    gameButton.style.display = "none";
    saveButton.style.display = "inline";

    finalScoreText.innerText = "Final score: " + score;
}

function saveScore() {
    const playerScore = {
        name: nameInput.value,
        score: score
    };

    fetch("https://hooks.zapier.com/hooks/catch/8338993/ujs9jj9/", {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(playerScore)
    });

    const listItem = document.createElement("li");

    listItem.innerText = nameInput.value + ": " + score + " points";

    scoreboardList.appendChild(listItem);

    messageText.innerText = "Score saved .";
}
