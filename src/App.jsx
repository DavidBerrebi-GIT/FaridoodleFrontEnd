import { useState } from 'react'
import './App.css'
import { createGame } from './api/fanfaronApi'
import GameSession from './components/GameSession'
import GameSetupPanel from './components/GameSetupPanel'
import useFanfaronFilterOptions from './hooks/useFanfaronFilterOptions'

function getInitialTheme() {
  const savedTheme = window.sessionStorage.getItem('faridoodle-theme')
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [hasBrandLogo, setHasBrandLogo] = useState(true)
  const [game, setGame] = useState(null)
  const [isStarting, setIsStarting] = useState(false)
  const [startError, setStartError] = useState('')
  const {
    options: filterOptions,
    isLoading: areFilterOptionsLoading,
    error: filterOptionsError,
    retry: retryFilterOptions,
  } = useFanfaronFilterOptions()
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  async function handleStartGame(settings) {
    setIsStarting(true)
    setStartError('')

    try {
      const createdGame = await createGame(settings)
      setGame({ ...createdGame, settings })
    } catch (error) {
      setStartError(
        error instanceof Error
          ? error.message
          : 'Une erreur inattendue est survenue pendant la création de la partie.',
      )
    } finally {
      setIsStarting(false)
    }
  }

  function handleReplay() {
    setGame(null)
    setStartError('')
  }

  function handleThemeToggle() {
    window.sessionStorage.setItem('faridoodle-theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <main className="game-layout">
        <header className="game-layout__header">
          {hasBrandLogo && (
            <img
              className="game-layout__logo"
              src="/farigoule.png"
              alt=""
              onError={() => setHasBrandLogo(false)}
            />
          )}
          <div className="game-layout__header-copy">
            <p className="game-layout__eyebrow">Jeu de devinettes</p>
            <h1 className="game-layout__title">Fanfaron mystère</h1>
            <p className="game-layout__intro">
              Retrouvez le Fanfaron choisi en comparant les indices de vos propositions.
            </p>
          </div>
          <button
            className="game-theme-toggle"
            type="button"
            onClick={handleThemeToggle}
            aria-label="Basculer entre le mode clair et le mode sombre"
            aria-pressed={theme === 'dark'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            <span>Passer en mode {nextTheme === 'dark' ? 'sombre' : 'clair'}</span>
          </button>
        </header>

        {game ? (
          <GameSession
            key={game.partieId}
            game={game}
            filterOptions={filterOptions}
            areFilterOptionsLoading={areFilterOptionsLoading}
            filterOptionsError={filterOptionsError}
            retryFilterOptions={retryFilterOptions}
            onReplay={handleReplay}
          />
        ) : (
          <GameSetupPanel
            options={filterOptions}
            isLoading={areFilterOptionsLoading}
            error={filterOptionsError}
            onRetry={retryFilterOptions}
            isStarting={isStarting}
            startError={startError}
            onStart={handleStartGame}
          />
        )}
      </main>
    </div>
  )
}

export default App
