function GameBoard({ board, onCellClick }) {
  return (
    <div className="game-board">
      {board.map((cell, index) => (
        <button
          className="game-cell"
          key={index}
          onClick={() => onCellClick(index)}
          disabled={cell !== null}
        >
          {cell}
        </button>
      ))}
    </div>
  );
}

export default GameBoard;