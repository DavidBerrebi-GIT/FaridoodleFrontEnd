import GuessResultsTable from './GuessResultsTable'

function GuessHistory({ guesses, showSurnameDirection }) {
  return (
    <section className="game-panel game-history" aria-labelledby="game-history-title">
      <h2 className="game-panel__heading" id="game-history-title">
        Historique des propositions
      </h2>
      <p className="game-panel__description">
        La proposition la plus récente apparaîtra en premier.
      </p>

      <GuessResultsTable
        guesses={guesses}
        emptyMessage="Aucune proposition pour le moment."
        ariaLabel="Historique défilant horizontalement"
        showSurnameDirection={showSurnameDirection}
      />

    </section>
  )
}

export default GuessHistory
