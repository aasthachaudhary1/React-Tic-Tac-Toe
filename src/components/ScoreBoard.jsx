
function ScoreBoard({ scores }) {
  return (
    <div className="score-board">
      <div className="score-box">
        <p>PLAYER X</p>
        <h2>{scores.X}</h2>
      </div>

      <div className="score-box">
        <p>TIES</p>
        <h2>{scores.ties}</h2>
      </div>

      <div className="score-box">
        <p>PLAYER O</p>
        <h2>{scores.O}</h2>
      </div>
    </div>
  );
}

export default ScoreBoard;
