import { useMemo, useState } from 'react'

function normalizeSearchText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr')
}

function GuessPanel({ fanfarons, isLoading, error, onRetry }) {
  const [query, setQuery] = useState('')
  const [selectedFanfaron, setSelectedFanfaron] = useState(null)
  const [isSuggestionListOpen, setIsSuggestionListOpen] = useState(false)
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1)

  const filteredFanfarons = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query.trim())
    if (!normalizedQuery) {
      return []
    }

    return fanfarons.filter((fanfaron) =>
      normalizeSearchText(fanfaron.surnom).includes(normalizedQuery),
    )
  }, [fanfarons, query])

  function selectFanfaron(fanfaron) {
    setSelectedFanfaron(fanfaron)
    setQuery(fanfaron.surnom)
    setIsSuggestionListOpen(false)
  }

  function handleInputChange(event) {
    setQuery(event.target.value)
    setSelectedFanfaron(null)
    setActiveSuggestionIndex(-1)
    setIsSuggestionListOpen(true)
  }

  function handleInputKeyDown(event) {
    if (event.key === 'Escape') {
      setIsSuggestionListOpen(false)
      return
    }

    if (event.key === 'ArrowDown' && filteredFanfarons.length > 0) {
      event.preventDefault()
      setIsSuggestionListOpen(true)
      setActiveSuggestionIndex((index) =>
        index < 0 ? 0 : (index + 1) % filteredFanfarons.length,
      )
    }

    if (event.key === 'ArrowUp' && filteredFanfarons.length > 0) {
      event.preventDefault()
      setIsSuggestionListOpen(true)
      setActiveSuggestionIndex(
        (index) =>
          index < 0
            ? filteredFanfarons.length - 1
            : (index - 1 + filteredFanfarons.length) % filteredFanfarons.length,
      )
    }

    if (
      event.key === 'Enter' &&
      isSuggestionListOpen &&
      activeSuggestionIndex >= 0 &&
      filteredFanfarons.length > 0
    ) {
      event.preventDefault()
      selectFanfaron(filteredFanfarons[activeSuggestionIndex])
    }
  }

  return (
    <section className="game-panel game-guess" aria-labelledby="game-guess-title">
      <h2 className="game-panel__heading" id="game-guess-title">
        Faire une proposition
      </h2>
      <p className="game-panel__description">
        Saisissez un surnom et choisissez une suggestion.
      </p>

      <div className="game-guess__form">
        <div className="game-guess__field">
          <label htmlFor="game-guess-name">Surnom du Fanfaron</label>
          <div className="game-guess__suggestion-container">
            <input
              className="game-guess__input"
              id="game-guess-name"
              type="text"
              placeholder="Commencez à saisir un surnom"
              autoComplete="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={isSuggestionListOpen && filteredFanfarons.length > 0}
              aria-controls="game-guess-suggestions"
              aria-activedescendant={
                isSuggestionListOpen &&
                activeSuggestionIndex >= 0 &&
                filteredFanfarons.length > 0
                  ? `game-guess-suggestion-${activeSuggestionIndex}`
                  : undefined
              }
              disabled={isLoading || Boolean(error)}
              value={query}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyDown}
              onFocus={() => {
                if (!selectedFanfaron) {
                  setIsSuggestionListOpen(true)
                }
              }}
            />
            {isSuggestionListOpen && filteredFanfarons.length > 0 && (
              <ul
                className="game-guess__suggestion-list"
                id="game-guess-suggestions"
                role="listbox"
              >
                {filteredFanfarons.map((fanfaron, index) => (
                  <li
                    className="game-guess__suggestion-option"
                    id={`game-guess-suggestion-${index}`}
                    key={fanfaron.id}
                    role="option"
                    aria-selected={index === activeSuggestionIndex}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => selectFanfaron(fanfaron)}
                  >
                    {fanfaron.surnom}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <button className="game-button" type="button" disabled>
          Proposer
        </button>
      </div>

      {isLoading && (
        <p className="game-guess__suggestions" role="status">
          Chargement des surnoms…
        </p>
      )}

      {error && (
        <div className="game-guess__error" role="alert">
          <p>{error}</p>
          <button className="game-button game-button--secondary" type="button" onClick={onRetry}>
            Réessayer
          </button>
        </div>
      )}

      {!isLoading && !error && !selectedFanfaron && query.trim() && (
        <p className="game-guess__suggestions" role="status">
          {filteredFanfarons.length > 0
            ? `${filteredFanfarons.length} suggestion(s) disponible(s).`
            : 'Aucun surnom ne correspond à cette recherche.'}
        </p>
      )}

      {!isLoading && !error && selectedFanfaron && (
        <p className="game-guess__suggestions" role="status">
          Surnom sélectionné : {selectedFanfaron.surnom}. L’envoi des propositions sera connecté
          avec l’endpoint de jeu.
        </p>
      )}

      {!isLoading && !error && !query.trim() && (
        <p className="game-guess__suggestions" role="status">
          Commencez à saisir un surnom pour afficher les suggestions.
        </p>
      )}

      <div className="game-guess__latest" aria-live="polite">
        <h3 className="game-guess__latest-title">Retour de la dernière proposition</h3>
        <p>Les indices par attribut apparaîtront ici.</p>
      </div>
    </section>
  )
}

export default GuessPanel
