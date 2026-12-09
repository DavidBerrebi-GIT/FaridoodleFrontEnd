import './App.css'
import FilterPanel from './components/FilterPanel'
import GameInfoPanel from './components/GameInfoPanel'
import GuessHistory from './components/GuessHistory'
import GuessPanel from './components/GuessPanel'

function App() {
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
        <GuessPanel />
        <FilterPanel />
      </div>

      <GuessHistory />
    </main>
  )
}

export default App
