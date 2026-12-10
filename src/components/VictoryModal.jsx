function VictoryModal({ guessCount, isReplaying, error, onReplay }) {
  return (
    <div className="game-victory__overlay">
      <div className="game-victory__fireworks" aria-hidden="true">
        <span className="game-victory__burst game-victory__burst--one" />
        <span className="game-victory__burst game-victory__burst--two" />
        <span className="game-victory__burst game-victory__burst--three" />
        <span className="game-victory__burst game-victory__burst--four" />
      </div>

      <section
        className="game-victory__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-victory-title"
        aria-describedby="game-victory-description"
      >
        <p className="game-layout__eyebrow">Partie gagnée</p>
        <h2 className="game-victory__title" id="game-victory-title">
          Bravo !
        </h2>
        <p className="game-victory__description" id="game-victory-description">
          Tu as trouvé le Fanfaron en {guessCount} coup{guessCount === 1 ? '' : 's'}.
        </p>

        {error && (
          <p className="game-guess__error" role="alert">
            {error}
          </p>
        )}

        <button
          className="game-button"
          type="button"
          onClick={onReplay}
          disabled={isReplaying}
          autoFocus
        >
          {isReplaying ? 'Nouvelle partie…' : 'Rejouer'}
        </button>
      </section>
    </div>
  )
}

export default VictoryModal
