const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '')

export async function fetchFanfarons(signal) {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  const response = await fetch(`${API_BASE_URL}/surnoms`, { signal })

  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }

  const fanfarons = await response.json()

  return fanfarons.sort((first, second) =>
    first.surnom.localeCompare(second.surnom, 'fr', { sensitivity: 'base' }),
  )
}

export async function postGuess(guess, signal) {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  const request = `${API_BASE_URL}/propositions?surnom=${encodeURIComponent(guess)}`
  const response = await fetch(request, { signal })

  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }

  const guessData = await response.json()

  return guessData
}
