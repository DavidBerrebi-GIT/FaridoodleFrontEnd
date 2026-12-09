import fanfaronAttributes from '../data/fanfaronAttributes'

function GuessHistory() {
  return (
    <section className="game-panel game-history" aria-labelledby="game-history-title">
      <h2 className="game-panel__heading" id="game-history-title">
        Historique des propositions
      </h2>
      <p className="game-panel__description">
        La proposition la plus récente apparaîtra en premier.
      </p>

      <div
        className="game-history__table-scroll"
        role="region"
        aria-label="Historique défilant horizontalement"
        tabIndex="0"
      >
        <table className="game-history__table">
          <thead>
            <tr>
              <th scope="col">Proposition</th>
              {fanfaronAttributes.map((attribute) => (
                <th scope="col" key={attribute.key}>
                  {attribute.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="game-history__empty" colSpan={fanfaronAttributes.length + 1}>
                Aucune proposition pour le moment.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="game-history__note">
        Les colonnes sont définies à partir d’une liste d’attributs modifiable.
      </p>
    </section>
  )
}

export default GuessHistory
