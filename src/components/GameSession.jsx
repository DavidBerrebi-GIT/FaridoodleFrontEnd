import { useState } from 'react'
import { fetchGameTarget } from '../api/fanfaronApi'
import FilterPanel from './FilterPanel'
import GameInfoPanel from './GameInfoPanel'
import GameResultModal from './GameResultModal'
import GuessHistory from './GuessHistory'
import GuessPanel from './GuessPanel'
import useFanfaronNames from '../hooks/useFanfaronNames'
import useProposition from '../hooks/useProposition'

const EMPTY_FILTERS = {
  promoEntrante: '',
  pupitre: '',
  role: '',
}

function GameSession({
  game,
  filterOptions,
  areFilterOptionsLoading,
  filterOptionsError,
  retryFilterOptions,
  onReplay,
}) {
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [history, setHistory] = useState([])
  const [etat, setEtat] = useState('en_cours')
  const [coupsRestants, setCoupsRestants] = useState(game.coupsRestants)
  const [winningSurname, setWinningSurname] = useState('')
  const [target, setTarget] = useState(null)
  const [isLoadingTarget, setIsLoadingTarget] = useState(false)
  const [targetError, setTargetError] = useState('')
  const { fanfarons, isLoading, error, retry } = useFanfaronNames(filters)
  const {
    submit,
    isSubmitting,
    error: submissionError,
  } = useProposition(game.partieId)
  const isOver = etat === 'gagne' || etat === 'perdu'

  async function loadTarget() {
    setIsLoadingTarget(true)
    setTargetError('')

    try {
      const loadedTarget = await fetchGameTarget(game.partieId)
      setTarget(loadedTarget)
    } catch (loadError) {
      setTargetError(
        loadError instanceof Error
          ? loadError.message
          : 'La cible n’a pas pu être révélée.',
      )
    } finally {
      setIsLoadingTarget(false)
    }
  }

  async function handleSubmitProposition(fanfaronId) {
    const result = await submit(fanfaronId)
    if (!result) return null

    setHistory((previousHistory) => [result, ...previousHistory])
    setEtat(result.etat)
    setCoupsRestants(result.coupsRestants)

    if (result.etat === 'gagne') {
      setWinningSurname(result.surnom.valeur)
    }

    if (result.etat === 'gagne' || result.etat === 'perdu') {
      await loadTarget()
    }

    return result
  }

  function handleFilterChange(attribute, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [attribute]: value,
    }))
  }

  function handleResetFilters() {
    setFilters(EMPTY_FILTERS)
  }

  return (
    <>
      <main className="game-layout__body" inert={isOver}>
        <GameInfoPanel
          guessCount={history.length}
          remainingGuesses={coupsRestants}
          gameState={etat}
        />

        <div className="game-layout__controls">
          <FilterPanel
            filters={filters}
            options={filterOptions}
            isOptionsLoading={areFilterOptionsLoading}
            optionsError={filterOptionsError}
            onRetryOptions={retryFilterOptions}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            matchingCount={fanfarons.length}
            isResultsLoading={isLoading}
            resultsError={error}
          />
          <GuessPanel
            key={`${filters.promoEntrante}|${filters.pupitre}|${filters.role}`}
            fanfarons={fanfarons}
            hasActiveFilters={Object.values(filters).some((value) => value !== '')}
            isLoading={isLoading}
            error={error}
            onRetry={retry}
            onSubmit={handleSubmitProposition}
            isSubmitting={isSubmitting}
            submissionError={submissionError}
            isGameOver={isOver}
          />
        </div>

        <GuessHistory
          guesses={history}
          showSurnameDirection={game.settings.indiceOrdreSurnom}
        />
      </main>

      {isOver && (
        <GameResultModal
          gameState={etat}
          guessCount={history.length}
          target={target}
          winningSurname={winningSurname}
          isLoadingTarget={isLoadingTarget}
          targetError={targetError}
          onRetryTarget={loadTarget}
          onReplay={onReplay}
        />
      )}
    </>
  )
}

export default GameSession
