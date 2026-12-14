import fanfaronAttributes from '../data/fanfaronAttributes'
import { enXA } from '../utils/promoEntrante'

function GuessResultsTable({
  guesses,
  emptyMessage,
  ariaLabel = 'Résultats de la proposition',
  showSurnameDirection = true,
}) {
  return (
    <div
      className="game-history__table-scroll"
      role="region"
      aria-label={ariaLabel}
      tabIndex="0"
    >
      <table className="game-history__table">
        <thead>
          <tr>
            {fanfaronAttributes.map((attribute) => (
              <th scope="col" key={attribute.key}>
                {attribute.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {guesses.length === 0 ? (
            <tr>
              <td className="game-history__empty" colSpan={fanfaronAttributes.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            guesses.map((guess, index) => (
              <tr key={`${guess.surnom.valeur}-${index}`}>
                {fanfaronAttributes.map((attribute) => {
                  const result = guess[attribute.key]
                  const direction =
                    attribute.key === 'surnom' && !showSurnameDirection
                      ? undefined
                      : result.directionCible
                  const displayDirection =
                    attribute.key === 'promoEntrante' ? -direction : direction
                  const isDirectional =
                    attribute.key === 'promoEntrante' ||
                    (attribute.key === 'surnom' && displayDirection !== undefined)
                  const matches = isDirectional
                    ? displayDirection === 0
                    : attribute.key === 'surnom'
                      ? guess.etat === 'gagne'
                      : result.correspond
                  const marker = isDirectional
                    ? displayDirection === 0
                      ? '✓'
                      : attribute.key === 'surnom'
                        ? displayDirection === -1
                          ? '→'
                          : '←'
                        : displayDirection === -1
                          ? '↑'
                          : '↓'
                    : matches
                      ? '✓'
                      : '×'
                  const markerLabel = isDirectional
                    ? displayDirection === -1
                      ? attribute.key === 'promoEntrante'
                        ? "L'année d'étude de la cible est plus élevée"
                        : 'Le surnom cible vient après dans l’ordre alphabétique'
                      : displayDirection === 1
                        ? attribute.key === 'promoEntrante'
                          ? "L'année d'étude de la cible est plus basse"
                          : 'Le surnom cible vient avant dans l’ordre alphabétique'
                        : 'Correspond'
                    : matches
                      ? 'Correspond'
                      : 'Ne correspond pas'

                  return (
                    <td
                      className={`game-history__result-cell ${
                        matches
                          ? 'game-history__result-cell--match'
                          : 'game-history__result-cell--mismatch'
                      }`}
                      key={attribute.key}
                    >
                      <span>
                        {attribute.key === 'promoEntrante'
                          ? enXA(result.valeur)
                          : result.valeur}
                      </span>
                      <span
                        className="game-history__result-marker"
                        aria-label={markerLabel}
                      >
                        {marker}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default GuessResultsTable
