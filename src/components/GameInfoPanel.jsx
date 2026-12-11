function GameInfoPanel({ guessCount, remainingGuesses, gameState }) {
  const stateLabel = {
    en_cours: 'En cours',
    gagne: 'Fanfaron trouvé',
    perdu: 'Partie perdue',
  }[gameState]

  return (
    <section className="game-info" aria-label="Informations de la partie">
      <div className="game-info__stat">
        <span className="game-info__label">Propositions faites</span>
        <span className="game-info__value">{guessCount}</span>
      </div>

      <div className="game-info__stat">
        <span className="game-info__label">État de la partie</span>
        <span className="game-info__value">{stateLabel}</span>
      </div>

      <div className="game-info__stat">
        <span className="game-info__label">Propositions restantes</span>
        <span className="game-info__value">
          {remainingGuesses === -1 ? 'Illimité' : remainingGuesses}
        </span>
      </div>

      <p className="game-info__rules">
        Proposez un Fanfaron et comparez ses attributs à ceux du Fanfaron mystère.
      </p>
    </section>
  )
}

export default GameInfoPanel
