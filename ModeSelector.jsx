
function ModeSelector({
  gameMode,
  setGameMode,
  difficulty,
  setDifficulty,
}) {
  return (
    <div className="mode-selector">
      <h3>Choose Your Mode</h3>

      <button
        className={gameMode === "pvp" ? "active" : ""}
        onClick={() => setGameMode("pvp")}
      >
        Player vs Player
      </button>

      <button
        className={gameMode === "cpu" ? "active" : ""}
        onClick={() => setGameMode("cpu")}
      >
        Player vs CPU
      </button>

      {gameMode === "cpu" && (
        <div className="difficulty-selector">
          <h3>Choose Difficulty</h3>

          <button
            className={difficulty === "easy" ? "active" : ""}
            onClick={() => setDifficulty("easy")}
          >
            Easy
          </button>

          <button
            className={difficulty === "medium" ? "active" : ""}
            onClick={() => setDifficulty("medium")}
          >
            Medium
          </button>

          <button
            className={difficulty === "hard" ? "active" : ""}
            onClick={() => setDifficulty("hard")}
          >
            Hard
          </button>
        </div>
      )}
    </div>
  );
}

export default ModeSelector;