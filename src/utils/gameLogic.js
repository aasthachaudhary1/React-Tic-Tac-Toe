
export const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(board) {
  for (let combination of winningCombinations) {
    const [a, b, c] = combination;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
}

export function checkDraw(board) {
  return board.every((cell) => cell !== null);
}

// Easy: Random move
function getRandomMove(board) {
  const emptyCells = board
    .map((cell, index) => cell === null ? index : null)
    .filter((index) => index !== null);

  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

// Medium: Win or block
function getMediumMove(board) {
  const emptyCells = board
    .map((cell, index) => cell === null ? index : null)
    .filter((index) => index !== null);

  for (let index of emptyCells) {
    const testBoard = [...board];
    testBoard[index] = "O";

    if (checkWinner(testBoard) === "O") return index;
  }

  for (let index of emptyCells) {
    const testBoard = [...board];
    testBoard[index] = "X";

    if (checkWinner(testBoard) === "X") return index;
  }

  if (board[4] === null) return 4;

  return getRandomMove(board);
}

// Hard: Minimax algorithm
function minimax(board, isMaximizing) {
  const result = checkWinner(board);

  if (result === "O") return 10;
  if (result === "X") return -10;
  if (checkDraw(board)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;

    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = "O";
        const score = minimax(board, false);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }

    return bestScore;
  } else {
    let bestScore = Infinity;

    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = "X";
        const score = minimax(board, true);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }

    return bestScore;
  }
}

function getHardMove(board) {
  let bestScore = -Infinity;
  let bestMove = null;

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = "O";
      const score = minimax(board, false);
      board[i] = null;

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  return bestMove;
}

export function getBestMove(board, difficulty = "medium") {
  if (difficulty === "easy") {
    return getRandomMove(board);
  }

  if (difficulty === "hard") {
    return getHardMove(board);
  }

  return getMediumMove(board);
}
