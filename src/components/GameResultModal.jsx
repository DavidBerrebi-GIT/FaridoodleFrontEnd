import { enXA } from '../utils/promoEntrante'

function GameResultModal({
  gameState,
  guessCount,
  target,
  winningSurname,
  isLoadingTarget,
  targetError,
  onRetryTarget,
  onReplay,
}) {
  const isWon = gameState === 'gagne'
  const targetSurname = target?.surnom || winningSurname

  return (
    <div className="game-victory__overlay">
      {isWon && (
        <div className="game-victory__fireworks" aria-hidden="true">
          <span className="game-victory__burst game-victory__burst--one" />
          <span className="game-victory__burst game-victory__burst--two" />
          <span className="game-victory__burst game-victory__burst--three" />
          <span className="game-victory__burst game-victory__burst--four" />
        </div>
      )}

      <section
        className="game-victory__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-result-title"
        aria-describedby="game-result-description"
      >
        <p className="game-layout__eyebrow">{isWon ? 'Partie gagnée' : 'Partie terminée'}</p>
        <h2 className="game-victory__title" id="game-result-title">
          {isWon ? 'Bravo !' : 'Dommage !'}
        </h2>
        <p className="game-victory__description" id="game-result-description">
          {isWon
            ? `Tu as trouvé ${targetSurname || 'le Fanfaron'} en ${guessCount} coup${guessCount === 1 ? '' : 's'}.`
            : `Tu as utilisé tes ${guessCount} propositions.`}
        </p>

        <div className="game-result__target" aria-live="polite">
          {isLoadingTarget && <p role="status">Révélation de la cible…</p>}
          {targetError && (
            <div className="game-guess__error" role="alert">
              <p>{targetError}</p>
              <button className="game-button game-button--secondary" type="button" onClick={onRetryTarget}>
                Réessayer
              </button>
            </div>
          )}
          {!isWon && target && (
            <>
              <h3>C’était :</h3>
              <dl>
                <div>
                  <dt>Surnom</dt>
                  <dd>{target.surnom}</dd>
                </div>
                <div>
                  <dt>Promo entrante</dt>
                  <dd>{enXA(target.promoEntrante)}</dd>
                </div>
                <div>
                  <dt>Pupitre</dt>
                  <dd>{target.pupitre}</dd>
                </div>
                <div>
                  <dt>Rôle</dt>
                  <dd>{target.role}</dd>
                </div>
              </dl>
            </>
          )}
        </div>

        <button className="game-button" type="button" onClick={onReplay} autoFocus>
          Rejouer
        </button>
      </section>
    </div>
  )
}

export default GameResultModal
