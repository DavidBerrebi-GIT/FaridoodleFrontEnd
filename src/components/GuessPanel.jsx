function GuessPanel() {
  return (
    <section className="game-panel game-guess" aria-labelledby="game-guess-title">
      <h2 className="game-panel__heading" id="game-guess-title">
        Faire une proposition
      </h2>
      <p className="game-panel__description">
        Saisissez un surnom et choisissez une suggestion.
      </p>

      <div className="game-guess__form">
        <label className="game-guess__field" htmlFor="game-guess-name">
          Surnom du Fanfaron
          <input
            className="game-guess__input"
            id="game-guess-name"
            type="text"
            placeholder="Commencez à saisir un surnom"
            autoComplete="off"
          />
        </label>
        <button className="game-button" type="button">
          Proposer
        </button>
      </div>

      <p className="game-guess__suggestions" role="status">
        Les suggestions apparaîtront ici.
      </p>

      <div className="game-guess__latest" aria-live="polite">
        <h3 className="game-guess__latest-title">Retour de la dernière proposition</h3>
        <p>Les indices par attribut apparaîtront ici.</p>
      </div>
    </section>
  )
}

export default GuessPanel
