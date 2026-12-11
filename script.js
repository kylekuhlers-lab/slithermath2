var snakeArray;
var direction;
var score;
var bestScore;
var gamePlaying;
var gameOverStatus = false;
var appleX;
var appleY;
var waitingForAnswer = false;
var newGameButton

// Questions array
var questions = [];

// Multiplication questions (1 through 12)
for (var x = 1; x <= 12; x++) {
    for (var y = 1; y <= 12; y++) {
        questions.push({
            q: "What is " + x + " x " + y + "?",
            a: String(x * y)
        });
    }
}

// Division questions
questions.push(
    { q: "What is 5 / 1?", a: "5" },
    { q: "What is 5 / 5?", a: "1" },

    { q: "What is 10 / 2?", a: "5" },
    { q: "What is 10 / 5?", a: "2" },

    { q: "What is 15 / 1?", a: "15" },
    { q: "What is 15 / 3?", a: "5" },
    { q: "What is 15 / 5?", a: "3" },
    { q: "What is 15 / 15?", a: "1" },

    { q: "What is 20 / 1?", a: "20" },
    { q: "What is 20 / 2?", a: "10" },
    { q: "What is 20 / 4?", a: "5" },
    { q: "What is 20 / 5?", a: "4" },
    { q: "What is 20 / 10?", a: "2" },
    { q: "What is 20 / 20?", a: "1" },

    { q: "What is 25 / 1?", a: "25" },
    { q: "What is 25 / 5?", a: "5" },
    { q: "What is 25 / 25?", a: "1" },

    { q: "What is 30 / 1?", a: "30" },
    { q: "What is 30 / 2?", a: "15" },
    { q: "What is 30 / 3?", a: "10" },
    { q: "What is 30 / 5?", a: "6" },
    { q: "What is 30 / 6?", a: "5" },
    { q: "What is 30 / 10?", a: "3" },
    { q: "What is 30 / 15?", a: "2" },
    { q: "What is 30 / 30?", a: "1" },

    { q: "What is 35 / 1?", a: "35" },
    { q: "What is 35 / 5?", a: "7" },
    { q: "What is 35 / 7?", a: "5" },
    { q: "What is 35 / 35?", a: "1" },

    { q: "What is 40 / 1?", a: "40" },
    { q: "What is 40 / 2?", a: "20" },
    { q: "What is 40 / 4?", a: "10" },
    { q: "What is 40 / 5?", a: "8" },
    { q: "What is 40 / 8?", a: "5" },
    { q: "What is 40 / 10?", a: "4" },
    { q: "What is 40 / 20?", a: "2" },
    { q: "What is 40 / 40?", a: "1" },

    { q: "What is 45 / 1?", a: "45" },
    { q: "What is 45 / 3?", a: "15" },
    { q: "What is 45 / 5?", a: "9" },
    { q: "What is 45 / 9?", a: "5" },
    { q: "What is 45 / 15?", a: "3" },
    { q: "What is 45 / 45?", a: "1" },

    { q: "What is 50 / 1?", a: "50" },
    { q: "What is 50 / 2?", a: "25" },
    { q: "What is 50 / 5?", a: "10" },
    { q: "What is 50 / 10?", a: "5" },
    { q: "What is 50 / 25?", a: "2" },
    { q: "What is 50 / 50?", a: "1" },

    { q: "What is 55 / 1?", a: "55" },
    { q: "What is 55 / 5?", a: "11" },
    { q: "What is 55 / 11?", a: "5" },
    { q: "What is 55 / 55?", a: "1" },

    { q: "What is 60 / 1?", a: "60" },
    { q: "What is 60 / 2?", a: "30" },
    { q: "What is 60 / 3?", a: "20" },
    { q: "What is 60 / 4?", a: "15" },
    { q: "What is 60 / 5?", a: "12" },
    { q: "What is 60 / 6?", a: "10" },
    { q: "What is 60 / 10?", a: "6" },
    { q: "What is 60 / 12?", a: "5" },
    { q: "What is 60 / 15?", a: "4" },
    { q: "What is 60 / 20?", a: "3" },
    { q: "What is 60 / 30?", a: "2" },
    { q: "What is 60 / 60?", a: "1" },

    { q: "What is 65 / 1?", a: "65" },
    { q: "What is 65 / 5?", a: "13" },
    { q: "What is 65 / 13?", a: "5" },
    { q: "What is 65 / 65?", a: "1" },

    { q: "What is 70 / 1?", a: "70" },
    { q: "What is 70 / 2?", a: "35" },
    { q: "What is 70 / 5?", a: "14" },
    { q: "What is 70 / 7?", a: "10" },
    { q: "What is 70 / 10?", a: "7" },
    { q: "What is 70 / 14?", a: "5" },
    { q: "What is 70 / 35?", a: "2" },
    { q: "What is 70 / 70?", a: "1" }
);

function setup() {
    var cnv = createCanvas(400, 480);
    var x = (windowWidth - width) / 2;
    var y = (windowHeight - height) / 2
    cnv.position(x, y)
    frameRate(5);
    resetGame();
}

function resetGame() {
    gamePlaying = false;
    gameOverStatus = false;
    waitingForAnswer = false;

    score = 0;
    bestScore = loadBestScore();

    snakeArray = [];

    makeSnakePiece(60, 200);
    makeSnakePiece(40, 200);

    direction = "RIGHT";

    appleX = 200;
    appleY = 200;

    noLoop();
}

function draw() {
    background(128, 128, 128);

    displayScore();
    addApple();

    if (gamePlaying && !gameOverStatus) {
        drawSnake();
    } else if (!gameOverStatus) {

        textAlign(CENTER);
        fill(0);

        textSize(24);
        text("Welcome to Slither Math!", width / 2, 175);

        textSize(16);
        text("INSTRUCTIONS", width / 2, 250);

        textSize(17);
        text("Use the arrow keys to move the snake.", width / 2, 270);
        text("Collect the apple to earn points.", width / 2, 290);
        text("Try to get the highest score", width / 2, 310);
        text("Answer multiplication and division questions", width / 2, 330);
        text("Don't hit the walls or yourself", width / 2, 350);
        text("If you get the answer wrong, the game is over", width / 2, 370);

        textSize(20);
        text("Press ENTER to start!", width / 2, 420);

        drawSnakeBody();
    }
}

function loadBestScore() {
    var savedScore = getItem("bestScore");


    if (savedScore !== null && savedScore !== undefined) {
        return Number(savedScore);
    }

    return 0;
}

function displayScore() {
    stroke(0);
    strokeWeight(1);

    line(0, 0, 0, height);
    line(0, height, width, height);
    line(width, height, width, 0);
    line(0, 0, width, 0);
    line(0, 38, width, 38);

    noStroke();
    fill(0, 102, 153);

    textSize(18);
    textAlign(LEFT);

    fill(0)
    text("Score", 30, 27);
    fill(0)
    text(score, 100, 27);

    text("Best Score", 200, 27);
    fill(0);
    text(bestScore, 300, 27);
    fill(0)
}

function makeSnakePiece(x, y) {
    snakeArray.push({
        xPos: x,
        yPos: y
    });
}

// Draw carrot with black outline
function addApple() {
    fill(255, 0, 0);
    stroke(0);
    strokeWeight(2);

    rect(appleX, appleY, 19, 19);

    noStroke();
}

// Draw rabbit with black outline
function drawSnakeBody() {
    fill(0, 255, 0);
    stroke(0);
    strokeWeight(2);

    for (var i = 0; i < snakeArray.length; i++) {
        rect(
            snakeArray[i].xPos,
            snakeArray[i].yPos,
            19,
            19
        );
    }

    noStroke();
}

function drawSnake() {

    if (waitingForAnswer || gameOverStatus) {
        return;
    }

    var nextX = snakeArray[0].xPos;
    var nextY = snakeArray[0].yPos;

    if (direction == "LEFT") {
        nextX -= 20;
    } else if (direction == "RIGHT") {
        nextX += 20;
    } else if (direction == "UP") {
        nextY -= 20;
    } else if (direction == "DOWN") {
        nextY += 20;
    }

    // Check wall collision
    if (
        nextX < 0 ||
        nextX >= width ||
        nextY < 40 ||
        nextY >= height
    ) {
        gameOver();
        return;
    }

    // Check carrot collision
    var eatingApple = (
        nextX == appleX &&
        nextY == appleY
    );

    var growSnake = false;

    // Ask question when carrot is collected
    if (eatingApple) {
        growSnake = askQuestion();

        // Wrong answer ends game
        if (!growSnake) {
            gameOver();
            return;
        }
    }

    // Grow rabbit
    if (growSnake) {
        var tail = snakeArray[snakeArray.length - 1];
        makeSnakePiece(tail.xPos, tail.yPos);
    }

    // Check collision with itself
    for (var i = 1; i < snakeArray.length; i++) {

        if (!growSnake && i == snakeArray.length - 1) {
            continue;
        }

        if (
            snakeArray[i].xPos == nextX &&
            snakeArray[i].yPos == nextY
        ) {
            gameOver();
            return;
        }
    }

    // Move rabbit body
    for (var i = snakeArray.length - 1; i >= 1; i--) {
        snakeArray[i].xPos = snakeArray[i - 1].xPos;
        snakeArray[i].yPos = snakeArray[i - 1].yPos;
    }

    // Move rabbit head
    snakeArray[0].xPos = nextX;
    snakeArray[0].yPos = nextY;

    // Move carrot after collecting it
    if (eatingApple) {
        moveApple();
    }

    drawSnakeBody();
}

function askQuestion() {

    waitingForAnswer = true;

    var randomIndex = floor(random(questions.length));
    var currentQuestion = questions[randomIndex];

    var userAnswer = prompt(currentQuestion.q);

    var correct = (
        userAnswer !== null &&
        userAnswer.trim() == currentQuestion.a
    );

    if (correct) {

        alert("Correct! +1 Point!");

        score++;

        if (score > bestScore) {
            bestScore = score;
            storeItem("bestScore", bestScore);
        }

        waitingForAnswer = false;
        return true;

    } else {

        waitingForAnswer = false;

        alert(
            "WRONG ANSWER! GAME OVER!\n" +
            "The correct answer was " +
            currentQuestion.a
        );

        return false;
    }
}

function keyPressed() {

    if (gameOverStatus) {
        return false;
    }

    if (gamePlaying == false) {

        if (keyCode == ENTER) {
            gamePlaying = true;
            loop();
        }

        return false;
    }

    if (keyCode == LEFT_ARROW && direction != "RIGHT") {
        direction = "LEFT";

    } else if (keyCode == UP_ARROW && direction != "DOWN") {
        direction = "UP";

    } else if (keyCode == RIGHT_ARROW && direction != "LEFT") {
        direction = "RIGHT";

    } else if (keyCode == DOWN_ARROW && direction != "UP") {
        direction = "DOWN";
    }

    return false;
}

// Move carrot to a random location away from the edges
function moveApple() {

    var randomX;
    var randomY;
    var appleOnSnake;

    do {
        // Keep away from left and right edges
        randomX = floor(random(2, width / 20 - 2)) * 20;

        // Keep away from top and bottom edges
        randomY = floor(random(2, (height - 40) / 20 - 2)) * 20 + 40;

        // Check if carrot spawns on rabbit
        appleOnSnake = snakeArray.some(function(piece) {
            return (
                piece.xPos == randomX &&
                piece.yPos == randomY
            );
        });

    } while (appleOnSnake);

    appleX = randomX;
    appleY = randomY;
}

function gameOver() {

    gameOverStatus = true;
    gamePlaying = false;
    waitingForAnswer = false;

    noLoop();

    if (score > bestScore) {
        bestScore = score;
        storeItem("bestScore", bestScore);
    }

    background(128, 128, 128);

    displayScore();

    fill(0);
    textAlign(CENTER);
    textSize(36);

    text("Game Over!", width / 2, height / 2);

    textSize(18);
    fill(0);

    text(
        "Press the 'New Game' button to restart",
        width / 2,
        height / 2 + 40
    );
}

function newGame() {
    resetGame();
    redraw();
}








