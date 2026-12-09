import './App.css'
import FilterPanel from './components/FilterPanel'
import GameInfoPanel from './components/GameInfoPanel'
import GuessHistory from './components/GuessHistory'
import GuessPanel from './components/GuessPanel'
import useFanfaronNames from './hooks/useFanfaronNames'

function App() {
  const { fanfarons, isLoading, error, retry } = useFanfaronNames()

  return (
    <main className="game-layout">
      <header className="game-layout__header">
        <p className="game-layout__eyebrow">Jeu de devinettes</p>
        <h1 className="game-layout__title">Fanfaron mystère</h1>
        <p className="game-layout__intro">
          Retrouvez le Fanfaron choisi en comparant les indices de vos propositions.
        </p>
      </header>

      <GameInfoPanel />

      <div className="game-layout__controls">
        <GuessPanel
          fanfarons={fanfarons}
          isLoading={isLoading}
          error={error}
          onRetry={retry}
        />
        <FilterPanel />
      </div>

      <GuessHistory />
    </main>
  )
}

export default App
