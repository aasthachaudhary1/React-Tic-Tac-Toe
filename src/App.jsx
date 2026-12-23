import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import ModeSelector from "./components/ModeSelector";
import GameBoard from "./components/GameBoard";
import ScoreBoard from "./components/ScoreBoard";
import ResultModal from "./components/ResultModal";

import {
  checkWinner,
  checkDraw,
  getBestMove,
} from "./utils/gameLogic";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [draw, setDraw] = useState(false);
  const [gameMode, setGameMode] = useState("pvp");

  const [scores, setScores] = useState(() => {
  const savedScores = localStorage.getItem("ticTacToeScores");

  return savedScores
    ? JSON.parse(savedScores)
    : { X: 0, O: 0, ties: 0 };
});
useEffect(() => {
  localStorage.setItem(
    "ticTacToeScores",
    JSON.stringify(scores)
  );
}, [scores]);

  function changeGameMode(mode) {
    setGameMode(mode);
    restartGame();
  }

  function updateResult(newBoard) {
    const gameWinner = checkWinner(newBoard);

    if (gameWinner) {
      setWinner(gameWinner);

      setScores((prevScores) => ({
        ...prevScores,
        [gameWinner]: prevScores[gameWinner] + 1,
      }));

      return true;
    }

    if (checkDraw(newBoard)) {
      setDraw(true);

      setScores((prevScores) => ({
        ...prevScores,
        ties: prevScores.ties + 1,
      }));

      return true;
    }

    return false;
  }

  function handleCellClick(index) {
    if (
      board[index] !== null ||
      winner ||
      draw ||
      (gameMode === "cpu" && currentPlayer === "O")
    ) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = currentPlayer;

    setBoard(newBoard);

    if (updateResult(newBoard)) {
      return;
    }

    if (gameMode === "cpu") {
      setCurrentPlayer("O");

      setTimeout(() => {
        const cpuBoard = [...newBoard];
        const cpuMove = getBestMove(cpuBoard);

        if (cpuMove === undefined) return;

        cpuBoard[cpuMove] = "O";
        setBoard(cpuBoard);

        if (!updateResult(cpuBoard)) {
          setCurrentPlayer("X");
        }
      }, 500);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  }

  function restartGame() {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
    setDraw(false);
  }

  return (
    <div className="app">
      <Header />

      <ModeSelector
        gameMode={gameMode}
        setGameMode={changeGameMode}
      />

      <h3 className="turn">
        {winner
          ? `${winner} Wins!`
          : draw
          ? "It's a Draw!"
          : gameMode === "cpu" && currentPlayer === "O"
          ? "CPU is thinking..."
          : `Player ${currentPlayer}'s Turn`}
      </h3>

      <GameBoard
        board={board}
        onCellClick={handleCellClick}
      />

      <ScoreBoard scores={scores} />

      {(winner || draw) && (
        <ResultModal
          winner={winner}
          draw={draw}
          onRestart={restartGame}
        />
      )}
    </div>
  );
}

export default App;

