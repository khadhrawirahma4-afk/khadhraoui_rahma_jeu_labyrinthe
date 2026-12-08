
// 1. The maze design
const maze = [
    [1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,0,1],
    [1,0,1,0,0,0,1,0,1],
    [1,0,1,0,1,0,1,0,1],
    [1,0,0,0,1,0,0,0,1],
    [1,1,1,0,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,1],
    [1,1,1,1,1,1,1,0,1]
];

// 2. Game elements
const mazeElement = document.getElementById("maze");
const timerElement = document.getElementById("timer");
const movesElement = document.getElementById("moves");
const bestElement = document.getElementById("bestTime");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const winMessage = document.getElementById("winMessage");
const finalTimeElement = document.getElementById("finalTime");
const playAgainBtn = document.getElementById("playAgainBtn");

// 3. Player position
const startPosition = { row: 1, col: 1 };
const exitPosition = { row: 8, col: 7 };

let player = { ...startPosition };

// 4. Game information
let moves = 0;
let seconds = 0;
let timerInterval = null;
let gameStarted = false;
let gameFinished = false;

// 5. Best time
let bestTime = Number(localStorage.getItem("sweetMazeBest")) || 0;

function updateBestTime() {
    if (bestTime > 0) {
        bestElement.textContent = formatTime(bestTime);
    } else {
        bestElement.textContent = "--:--";
    }
}

// 6. Format the timer
function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;

    return String(minutes).padStart(2, "0") + ":" +
           String(secs).padStart(2, "0");
}

// 7. Draw the maze
function drawMaze() {
    mazeElement.innerHTML = "";

    for (let row = 0; row < maze.length; row++) {

        for (let col = 0; col < maze[row].length; col++) {

            const cell = document.createElement("div");

            cell.classList.add("cell");

            if (maze[row][col] === 1) {
                cell.classList.add("wall");
            } else {
                cell.classList.add("path");
            }

            if (row === exitPosition.row &&
                col === exitPosition.col) {
                cell.classList.add("exit");
                cell.textContent = "🚪";
            }

            if (row === player.row && col === player.col) {
                cell.classList.add("player");
                cell.textContent = "🐰";
            }

            mazeElement.appendChild(cell);
        }
    }
}

// 8. Start the timer
function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function () {
        seconds++;
        timerElement.textContent = formatTime(seconds);
    }, 1000);
}

// 9. Start the game
function startGame() {
    if (gameStarted || gameFinished) return;

    gameStarted = true;
    startBtn.textContent = "Playing... 🌸";
    startTimer();
}

// 10. Move the player
function movePlayer(direction) {

    if (!gameStarted || gameFinished) return;

    let newRow = player.row;
    let newCol = player.col;

    if (direction === "up") newRow--;
    if (direction === "down") newRow++;
    if (direction === "left") newCol--;
    if (direction === "right") newCol++;

    // Check the walls
    if (maze[newRow][newCol] === 1) return;

    // Update player position
    player.row = newRow;
    player.col = newCol;

    moves++;
    movesElement.textContent = moves;

    drawMaze();

    // Check the exit
    if (player.row === exitPosition.row &&
        player.col === exitPosition.col) {
        winGame();
    }
}

// 11. Win the game
function winGame() {

    gameFinished = true;

    clearInterval(timerInterval);
    timerInterval = null;

    finalTimeElement.textContent = formatTime(seconds);

    if (bestTime === 0 || seconds < bestTime) {
        bestTime = seconds;

        localStorage.setItem("sweetMazeBest", bestTime);

        updateBestTime();
    }

    winMessage.classList.remove("hidden");
}

// 12. Reset the game
function resetGame() {

    clearInterval(timerInterval);
    timerInterval = null;

    player = { ...startPosition };

    moves = 0;
    seconds = 0;

    gameStarted = false;
    gameFinished = false;

    timerElement.textContent = "00:00";
    movesElement.textContent = "0";

    startBtn.textContent = "Start Game ✨";

    winMessage.classList.add("hidden");

    drawMaze();
}

// 13. Keyboard controls
document.addEventListener("keydown", function(event) {

    const keys = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right"
    };

    const direction = keys[event.key];

    if (direction) {
        event.preventDefault();
        movePlayer(direction);
    }
});

// 14. Mobile buttons
document.querySelectorAll("[data-direction]").forEach(button => {

    button.addEventListener("click", function() {
        movePlayer(this.dataset.direction);
    });

});

// 15. Button events
startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", resetGame);

playAgainBtn.addEventListener("click", resetGame);

// 16. Initialize the game
updateBestTime();
drawMaze();
