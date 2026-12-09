import fanfaronAttributes from '../data/fanfaronAttributes'

function FilterPanel() {
  return (
    <section className="game-panel game-filter" aria-labelledby="game-filter-title">
      <h2 className="game-panel__heading" id="game-filter-title">
        Filtrer les suggestions
      </h2>
      <p className="game-panel__description">
        Réduisez la liste des Fanfaron proposés.
      </p>

      <div className="game-filter__fields">
        <label className="game-filter__field" htmlFor="game-filter-attribute">
          Attribut
          <select className="game-filter__select" id="game-filter-attribute" defaultValue="">
            <option value="">Choisir un attribut</option>
            {fanfaronAttributes.map((attribute) => (
              <option value={attribute.key} key={attribute.key}>
                {attribute.label}
              </option>
            ))}
          </select>
        </label>

        <label className="game-filter__field" htmlFor="game-filter-value">
          Valeur
          <input
            className="game-filter__input"
            id="game-filter-value"
            type="text"
            placeholder="Saisir une valeur"
          />
        </label>
      </div>

      <div className="game-filter__actions">
        <button className="game-button game-button--secondary" type="button">
          Ajouter un filtre
        </button>
      </div>

      <p className="game-filter__note">
        Les attributs et leurs valeurs seront ajustés au schéma complet des données.
      </p>
    </section>
  )
}

export default FilterPanel
