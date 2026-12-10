import { useState } from 'react'
import './App.css'
import FilterPanel from './components/FilterPanel'
import GameInfoPanel from './components/GameInfoPanel'
import GuessHistory from './components/GuessHistory'
import GuessPanel from './components/GuessPanel'
import useFanfaronNames from './hooks/useFanfaronNames'
import useProposition from './hooks/useProposition'

function App() {
  const { fanfarons, isLoading, error, retry } = useFanfaronNames()
  const {
    submit,
    isSubmitting,
    error: submissionError,
    response: latestResponse,
  } = useProposition()
  const [history, setHistory] = useState([])

  async function handleSubmitProposition(id) {
    const result = await submit(id)
    if (result) {
      setHistory((previousHistory) => [result, ...previousHistory])
    }
  }

  return (
    <main className="game-layout">
      <header className="game-layout__header">
        <p className="game-layout__eyebrow">Jeu de devinettes</p>
        <h1 className="game-layout__title">Fanfaron mystère</h1>
        <p className="game-layout__intro">
          Retrouvez le Fanfaron choisi en comparant les indices de vos propositions.
        </p>
      </header>

      <GameInfoPanel guessCount={history.length} />

      <div className="game-layout__controls">
        <GuessPanel
          fanfarons={fanfarons}
          isLoading={isLoading}
          error={error}
          onRetry={retry}
          onSubmit={handleSubmitProposition}
          isSubmitting={isSubmitting}
          submissionError={submissionError}
          latestResponse={latestResponse}
        />
        <FilterPanel />
      </div>

      <GuessHistory guesses={history} />
    </main>
  )
}

export default App
