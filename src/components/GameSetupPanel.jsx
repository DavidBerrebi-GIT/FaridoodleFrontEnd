import { useState } from 'react'
import {enXA} from '../utils/promoEntrante'
const GUESS_LIMIT_OPTIONS = [
  { value: 5, label: '5 propositions' },
  { value: 10, label: '10 propositions' },
  { value: 15, label: '15 propositions' },
  { value: -1, label: 'Illimité' },
]

function GameSetupPanel({
  options,
  isLoading,
  error,
  onRetry,
  isStarting,
  startError,
  onStart,
}) {
  const promoValues = [...new Set(options?.promoEntrante ?? [])].sort(
    (first, second) => first - second,
  )
  const lastPromoIndex = Math.max(0, promoValues.length - 1)
  const [promoRange, setPromoRange] = useState(null)
  const [maxPropositions, setMaxPropositions] = useState(10)
  const [indiceOrdreSurnom, setIndiceOrdreSurnom] = useState(true)
  const [pupitre, setPupitre] = useState('')
  const [role, setRole] = useState('')
  const minPromoIndex = Math.min(promoRange?.min ?? 0, lastPromoIndex)
  const maxPromoIndex = Math.min(promoRange?.max ?? lastPromoIndex, lastPromoIndex)
  const rangeStart = lastPromoIndex ? (minPromoIndex / lastPromoIndex) * 100 : 0
  const rangeEnd = lastPromoIndex ? (maxPromoIndex / lastPromoIndex) * 100 : 100
  const hasPromoOptions = promoValues.length > 0
  const isDisabled = isLoading || Boolean(error) || !hasPromoOptions || isStarting

  function handleMinChange(event) {
    const min = Number(event.target.value)
    setPromoRange((currentRange) => ({
      min: Math.min(min, currentRange?.max ?? lastPromoIndex),
      max: currentRange?.max ?? lastPromoIndex,
    }))
  }

  function handleMaxChange(event) {
    const max = Number(event.target.value)
    setPromoRange((currentRange) => ({
      min: currentRange?.min ?? 0,
      max: Math.max(max, currentRange?.min ?? 0),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isDisabled) return

    onStart({
      promoMin: promoValues[minPromoIndex],
      promoMax: promoValues[maxPromoIndex],
      maxPropositions,
      indiceOrdreSurnom,
      pupitre: pupitre || null,
      role: role || null,
    })
  }

  return (
    <section className="game-panel game-setup" aria-labelledby="game-setup-title">
      <h2 className="game-panel__heading" id="game-setup-title">
        Préparer une partie
      </h2>
      <p className="game-panel__description">
        Choisissez les paramètres de difficulté avant de tirer une nouvelle cible.
      </p>

      {isLoading && (
        <p className="game-setup__status" role="status">
          Chargement des promos disponibles…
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

      {!isLoading && !error && !hasPromoOptions && (
        <p className="game-setup__status" role="alert">
          Aucune promo disponible pour créer une partie.
        </p>
      )}

      {!isLoading && !error && hasPromoOptions && (
        <form className="game-setup__form" onSubmit={handleSubmit}>
          <fieldset className="game-setup__fieldset">
            <legend>Promos possibles pour la cible</legend>
            <p className="game-setup__help">
              Les bornes sont inclusives. Les propositions restent possibles parmi tous les Fanfaron.
            </p>
            <div
              className="game-setup__range"
              style={{
                '--range-start': `${rangeStart}%`,
                '--range-end': `${rangeEnd}%`,
              }}
            >
              <div className="game-setup__range-track" aria-hidden="true" />
              <div className="game-setup__range-selection" aria-hidden="true" />
              <input
                className="game-setup__range-input game-setup__range-input--min"
                type="range"
                min="0"
                max={lastPromoIndex}
                step="1"
                value={minPromoIndex}
                disabled={isDisabled || promoValues.length === 1}
                aria-label="Promo minimale de la cible"
                onChange={handleMinChange}
              />
              <input
                className="game-setup__range-input game-setup__range-input--max"
                type="range"
                min="0"
                max={lastPromoIndex}
                step="1"
                value={maxPromoIndex}
                disabled={isDisabled || promoValues.length === 1}
                aria-label="Promo maximale de la cible"
                onChange={handleMaxChange}
              />
            </div>
            <div className="game-setup__range-values" aria-live="polite">
              <span>
                Minimum : <strong>{enXA(promoValues[minPromoIndex])}</strong>
              </span>
              <span>
                Maximum : <strong>{enXA(promoValues[maxPromoIndex])}</strong>
              </span>
            </div>
          </fieldset>

          <div className="game-setup__attributes">
            <label className="game-setup__field" htmlFor="game-setup-pupitre">
              Pupitre de la cible
              <select
                className="game-filter__select"
                id="game-setup-pupitre"
                value={pupitre}
                disabled={isDisabled}
                onChange={(event) => setPupitre(event.target.value)}
              >
                <option value="">Tous les pupitres</option>
                {(options?.pupitre ?? []).map((value) => (
                  <option value={value} key={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>

            <label className="game-setup__field" htmlFor="game-setup-role">
              Rôle de la cible
              <select
                className="game-filter__select"
                id="game-setup-role"
                value={role}
                disabled={isDisabled}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="">Tous les rôles</option>
                {(options?.role ?? []).map((value) => (
                  <option value={value} key={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="game-setup__field" htmlFor="game-setup-max-propositions">
            Nombre maximal de propositions
            <select
              className="game-filter__select"
              id="game-setup-max-propositions"
              value={maxPropositions}
              disabled={isDisabled}
              onChange={(event) => setMaxPropositions(Number(event.target.value))}
            >
              {GUESS_LIMIT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="game-setup__checkbox">
            <input
              type="checkbox"
              checked={indiceOrdreSurnom}
              disabled={isDisabled}
              onChange={(event) => setIndiceOrdreSurnom(event.target.checked)}
            />
            <span>Afficher un indice sur l’ordre alphabétique du surnom</span>
          </label>

          {startError && (
            <p className="game-guess__error" role="alert">
              {startError}
            </p>
          )}

          <button className="game-button" type="submit" disabled={isDisabled}>
            {isStarting ? 'Création de la partie…' : 'Commencer la partie'}
          </button>
        </form>
      )}
    </section>
  )
}

export default GameSetupPanel
