// ===== GAME STATE =====
let board = ["", "", "", "", "", "", "", "", ""];  // 9 empty cells
let currentPlayer = "X";   // X always starts
let gameOver = false;

// ===== WINNING COMBINATIONS =====
const winPatterns = [
  [0, 1, 2],  // top row
  [3, 4, 5],  // middle row
  [6, 7, 8],  // bottom row
  [0, 3, 6],  // left column
  [1, 4, 7],  // middle column
  [2, 5, 8],  // right column
  [0, 4, 8],  // diagonal
  [2, 4, 6],  // diagonal
];

// ===== GET ELEMENTS =====
const cells = document.querySelectorAll(".cell");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");

// ===== ADD CLICK TO EACH CELL =====
cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

// ===== RESET BUTTON =====
resetBtn.addEventListener("click", resetGame);

// ===== HANDLE CLICK =====
function handleCellClick(event) {
  const index = event.target.dataset.index;  // which cell was clicked

  // If cell already filled OR game is over → do nothing
  if (board[index] !== "" || gameOver) return;

  // Mark the board array
  board[index] = currentPlayer;

  // Show X or O in the cell
  event.target.textContent = currentPlayer;
  event.target.classList.add(currentPlayer.toLowerCase(), "taken");

  // Check if current player won
  const winnerCombo = checkWinner();
  if (winnerCombo) {
    statusEl.textContent = `🎉 Player ${currentPlayer} Wins!`;
    highlightWinner(winnerCombo);
    gameOver = true;
    return;
  }

  // Check draw (all 9 cells filled)
  if (board.every((cell) => cell !== "")) {
    statusEl.textContent = "🤝 It's a Draw!";
    gameOver = true;
    return;
  }

  // Switch player
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = `Player ${currentPlayer}'s Turn`;
}

// ===== CHECK WINNER =====
function checkWinner() {
  for (let combo of winPatterns) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;  // return winning cells
    }
  }
  return null;  // no winner yet
}

// ===== HIGHLIGHT WINNING CELLS =====
function highlightWinner(combo) {
  combo.forEach((index) => {
    cells[index].classList.add("winner");
  });
}

// ===== RESET GAME =====
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  statusEl.textContent = "Player X's Turn";

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.className = "cell";  // remove all extra classes
  });
}