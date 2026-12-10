import fanfaronAttributes from '../data/fanfaronAttributes'

function GuessResultsTable({
  guesses,
  emptyMessage,
  ariaLabel = 'Résultats de la proposition',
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
                  const matches = result.correspond

                  return (
                    <td
                      className={`game-history__result-cell ${
                        matches
                          ? 'game-history__result-cell--match'
                          : 'game-history__result-cell--mismatch'
                      }`}
                      key={attribute.key}
                    >
                      <span>{result.valeur}</span>
                      <span
                        className="game-history__result-marker"
                        aria-label={matches ? 'Correspond' : 'Ne correspond pas'}
                      >
                        {matches ? 'V' : 'X'}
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
