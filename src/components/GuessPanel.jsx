import { useEffect, useMemo, useRef, useState } from 'react'
import GuessResultsTable from './GuessResultsTable'

function normalizeSearchText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr')
}

function GuessPanel({
  fanfarons,
  hasActiveFilters,
  isLoading,
  error,
  onRetry,
  onSubmit,
  isSubmitting,
  submissionError,
  latestResponse,
  isGameOver,
  showSurnameDirection,
}) {
  const fieldRef = useRef(null)
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [selectedFanfaron, setSelectedFanfaron] = useState(null)
  const [isSuggestionListOpen, setIsSuggestionListOpen] = useState(false)
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1)

  useEffect(() => {
    function handleDocumentPointerDown(event) {
      if (fieldRef.current?.contains(event.target)) {
        return
      }

      inputRef.current?.blur()
      setIsSuggestionListOpen(false)
      setActiveSuggestionIndex(-1)
    }

    document.addEventListener('pointerdown', handleDocumentPointerDown)
    return () => document.removeEventListener('pointerdown', handleDocumentPointerDown)
  }, [])

  const filteredFanfarons = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query.trim())
    if (!normalizedQuery) {
      return fanfarons
    }

    return fanfarons.filter((fanfaron) =>
      normalizeSearchText(fanfaron.surnom).includes(normalizedQuery),
    )
  }, [fanfarons, query])
  const canShowSuggestions = hasActiveFilters || query.trim().length > 0
  const shouldShowSuggestions =
    isSuggestionListOpen && canShowSuggestions && filteredFanfarons.length > 0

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

    if (
      event.key === 'ArrowDown' &&
      canShowSuggestions &&
      filteredFanfarons.length > 0
    ) {
      event.preventDefault()
      setIsSuggestionListOpen(true)
      setActiveSuggestionIndex((index) =>
        index < 0 ? 0 : (index + 1) % filteredFanfarons.length,
      )
    }

    if (
      event.key === 'ArrowUp' &&
      canShowSuggestions &&
      filteredFanfarons.length > 0
    ) {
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
      shouldShowSuggestions &&
      activeSuggestionIndex >= 0 &&
      filteredFanfarons.length > 0
    ) {
      event.preventDefault()
      selectFanfaron(filteredFanfarons[activeSuggestionIndex])
    }
  }

  async function handleProposerClick() {
    if (!selectedFanfaron || isSubmitting) return
    const result = await onSubmit(selectedFanfaron.id)
    if (result) {
      setQuery('')
      setSelectedFanfaron(null)
      setIsSuggestionListOpen(false)
      setActiveSuggestionIndex(-1)
      inputRef.current?.blur()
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
        <div className="game-guess__field" ref={fieldRef}>
          <label htmlFor="game-guess-name">Surnom du Fanfaron</label>
          <div className="game-guess__suggestion-container">
            <input
              className="game-guess__input"
              ref={inputRef}
              id="game-guess-name"
              type="text"
              placeholder="Surnom"
              autoComplete="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={shouldShowSuggestions}
              aria-controls="game-guess-suggestions"
              aria-activedescendant={
                shouldShowSuggestions &&
                activeSuggestionIndex >= 0 &&
                filteredFanfarons.length > 0
                  ? `game-guess-suggestion-${activeSuggestionIndex}`
                  : undefined
              }
              disabled={isGameOver || isLoading || Boolean(error)}
              value={query}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyDown}
              onBlur={() => {
                setIsSuggestionListOpen(false)
                setActiveSuggestionIndex(-1)
              }}
              onFocus={() => {
                if (!selectedFanfaron) {
                  setIsSuggestionListOpen(canShowSuggestions)
                }
              }}
            />
            {shouldShowSuggestions && (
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
        <button
          className="game-button"
          type="button"
          onClick={handleProposerClick}
          disabled={isGameOver || !selectedFanfaron || isSubmitting}
        >
          {isSubmitting ? 'Envoi…' : 'Proposer'}
        </button>
      </div>

      {isSubmitting && (
        <p className="game-guess__suggestions" role="status">
          Envoi de la proposition…
        </p>
      )}

      {submissionError && (
        <p className="game-guess__error" role="alert">
          {submissionError}
        </p>
      )}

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

      {!isLoading && !error && !query.trim() && (
        <p className="game-guess__suggestions" role="status">
          {hasActiveFilters
            ? 'Cliquez sur le champ pour voir les surnoms filtrés, ou commencez à saisir.'
            : 'Saisissez quelques lettres ou activez un filtre pour afficher des suggestions.'}
        </p>
      )}

      <div className="game-guess__latest" aria-live="polite">
        <h3 className="game-guess__latest-title">Retour de la dernière proposition</h3>
        {latestResponse ? (
          <GuessResultsTable
            guesses={[latestResponse]}
            ariaLabel="Dernière proposition"
            showSurnameDirection={showSurnameDirection}
          />
        ) : (
          <p>Les indices par attribut apparaîtront ici.</p>
        )}
      </div>
    </section>
  )
}

export default GuessPanel
