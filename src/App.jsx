import { useState } from 'react'
import './App.css'
import FilterPanel from './components/FilterPanel'
import GameInfoPanel from './components/GameInfoPanel'
import GuessHistory from './components/GuessHistory'
import GuessPanel from './components/GuessPanel'
import VictoryModal from './components/VictoryModal'
import { startNewGame } from './api/fanfaronApi'
import useFanfaronFilterOptions from './hooks/useFanfaronFilterOptions'
import useFanfaronNames from './hooks/useFanfaronNames'
import useProposition from './hooks/useProposition'

function App() {
  const [filters, setFilters] = useState({
    promoEntrante: '',
    pupitre: '',
    role: '',
  })
  const { fanfarons, isLoading, error, retry } = useFanfaronNames(filters)
  const {
    options: filterOptions,
    isLoading: areFilterOptionsLoading,
    error: filterOptionsError,
    retry: retryFilterOptions,
  } = useFanfaronFilterOptions()
  const {
    submit,
    isSubmitting,
    error: submissionError,
    response: latestResponse,
    reset: resetProposition,
  } = useProposition()
  const [history, setHistory] = useState([])
  const [isWon, setIsWon] = useState(false)
  const [isReplaying, setIsReplaying] = useState(false)
  const [replayError, setReplayError] = useState('')

  async function handleSubmitProposition(id) {
    const result = await submit(id)
    if (result) {
      setHistory((previousHistory) => [result, ...previousHistory])
      if (result.surnom.correspond) {
        setIsWon(true)
      }
    }

    return result
  }

  async function handleReplay() {
    setIsReplaying(true)
    setReplayError('')

    try {
      await startNewGame()
      setHistory([])
      handleResetFilters()
      resetProposition()
      setIsWon(false)
    } catch (error) {
      setReplayError(
        error instanceof Error
          ? error.message
          : 'Une erreur inattendue est survenue pendant le redémarrage de la partie.',
      )
    } finally {
      setIsReplaying(false)
    }
  }

  function handleFilterChange(attribute, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [attribute]: value,
    }))
  }

  function handleResetFilters() {
    setFilters({
      promoEntrante: '',
      pupitre: '',
      role: '',
    })
  }

  return (
    <>
      <main className="game-layout" inert={isWon}>
        <header className="game-layout__header">
          <p className="game-layout__eyebrow">Jeu de devinettes</p>
          <h1 className="game-layout__title">Fanfaron mystère</h1>
          <p className="game-layout__intro">
            Retrouvez le Fanfaron choisi en comparant les indices de vos propositions.
          </p>
        </header>

        <GameInfoPanel guessCount={history.length} isWon={isWon} />

        <div className="game-layout__controls">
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
            latestResponse={latestResponse}
          />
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
        </div>

        <GuessHistory guesses={history} />
      </main>
      {isWon && (
        <VictoryModal
          guessCount={history.length}
          isReplaying={isReplaying}
          error={replayError}
          onReplay={handleReplay}
        />
      )}
    </>
  )
}

export default App
