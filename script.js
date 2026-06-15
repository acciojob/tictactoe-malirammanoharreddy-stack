//your JS code here. If required.
const submitBtn = document.getElementById("submit");
const container = document.querySelector(".container");

let player1 = "";
let player2 = "";
let currentPlayer = "";
let currentSymbol = "x";
let gameOver = false;

submitBtn.addEventListener("click", () => {
    player1 = document.getElementById("player-1").value;
    player2 = document.getElementById("player-2").value;

    if (!player1 || !player2) return;

    currentPlayer = player1;
    currentSymbol = "x";
    gameOver = false;

    container.innerHTML = `
        <h1>Tic Tac Toe</h1>
        <div class="message">${player1}, you're up</div>

        <div class="board">
            <div class="cell" id="1"></div>
            <div class="cell" id="2"></div>
            <div class="cell" id="3"></div>
            <div class="cell" id="4"></div>
            <div class="cell" id="5"></div>
            <div class="cell" id="6"></div>
            <div class="cell" id="7"></div>
            <div class="cell" id="8"></div>
            <div class="cell" id="9"></div>
        </div>
    `;

    document.querySelectorAll(".cell").forEach(cell => {
        cell.addEventListener("click", handleClick);
    });
});

function handleClick() {
    if (gameOver || this.textContent !== "") return;

    this.textContent = currentSymbol;

    if (checkWinner()) {
        document.querySelector(".message").textContent =
            `${currentPlayer}, congratulations you won!`;
        gameOver = true;
        return;
    }

    if (currentSymbol === "x") {
        currentSymbol = "o";
        currentPlayer = player2;
    } else {
        currentSymbol = "x";
        currentPlayer = player1;
    }

    document.querySelector(".message").textContent =
        `${currentPlayer}, you're up`;
}

function checkWinner() {
    const cells = document.querySelectorAll(".cell");
    const board = Array.from(cells).map(cell => cell.textContent);

    const wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let [a, b, c] of wins) {
        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return true;
        }
    }

    return false;
}