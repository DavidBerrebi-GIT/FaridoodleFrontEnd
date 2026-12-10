function FilterPanel({
  filters,
  options,
  isOptionsLoading,
  optionsError,
  onRetryOptions,
  onFilterChange,
  onReset,
  matchingCount,
  isResultsLoading,
  resultsError,
}) {
  const optionsAreUnavailable = isOptionsLoading || Boolean(optionsError)
  const hasActiveFilters = Object.values(filters).some((value) => value !== '')

  return (
    <section className="game-panel game-filter" aria-labelledby="game-filter-title">
      <h2 className="game-panel__heading" id="game-filter-title">
        Filtrer les suggestions
      </h2>
      <p className="game-panel__description">
        Affinez les surnoms proposés avec les attributs des Fanfaron.
      </p>

      <div className="game-filter__fields">
        <label className="game-filter__field" htmlFor="game-filter-promo">
          Promo entrante
          <select
            className="game-filter__select"
            id="game-filter-promo"
            value={filters.promoEntrante}
            onChange={(event) => onFilterChange('promoEntrante', event.target.value)}
            disabled={optionsAreUnavailable}
          >
            <option value="">Toutes les promos</option>
            {(options?.promoEntrante ?? []).map((value) => (
              <option value={value} key={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label className="game-filter__field" htmlFor="game-filter-pupitre">
          Pupitre
          <select
            className="game-filter__select"
            id="game-filter-pupitre"
            value={filters.pupitre}
            onChange={(event) => onFilterChange('pupitre', event.target.value)}
            disabled={optionsAreUnavailable}
          >
            <option value="">Tous les pupitres</option>
            {(options?.pupitre ?? []).map((value) => (
              <option value={value} key={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label className="game-filter__field" htmlFor="game-filter-role">
          Rôle
          <select
            className="game-filter__select"
            id="game-filter-role"
            value={filters.role}
            onChange={(event) => onFilterChange('role', event.target.value)}
            disabled={optionsAreUnavailable}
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

      <div className="game-filter__actions">
        <button
          className="game-button game-button--secondary"
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters}
        >
          Réinitialiser
        </button>
      </div>

      {isOptionsLoading && (
        <p className="game-filter__status" role="status">
          Chargement des options de filtre…
        </p>
      )}

      {optionsError && (
        <div className="game-guess__error" role="alert">
          <p>{optionsError}</p>
          <button
            className="game-button game-button--secondary"
            type="button"
            onClick={onRetryOptions}
          >
            Réessayer
          </button>
        </div>
      )}

      {!isOptionsLoading && !optionsError && isResultsLoading && (
        <p className="game-filter__status" role="status">
          Mise à jour des surnoms…
        </p>
      )}

      {!isOptionsLoading && !optionsError && !isResultsLoading && !resultsError && (
        <p className="game-filter__status" role="status">
          {matchingCount === 0
            ? 'Aucun Fanfaron ne correspond aux filtres.'
            : `${matchingCount} Fanfaron${matchingCount > 1 ? 's' : ''} correspond${matchingCount > 1 ? 'ent' : ''} aux filtres.`}
        </p>
      )}
    </section>
  )
}

export default FilterPanel
