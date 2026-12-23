function ResultModal({ winner, draw, onRestart }) {
  return (
    <div className="result-modal">
      <h2>{draw ? "ROUND TIED" : "ROUND WON"}</h2>

      <p>
        {draw ? "It's a Draw!" : `Player ${winner} Wins!`}
      </p>

      <button onClick={onRestart}>
        Next Round
      </button>
    </div>
  );
}

export default ResultModal;