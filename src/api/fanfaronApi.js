import fanfaronAttributes from '../data/fanfaronAttributes'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '')

export async function fetchFanfarons(filters = {}, signal) {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  const searchParams = new URLSearchParams()
  Object.entries(filters).forEach(([attribute, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      searchParams.set(attribute, String(value))
    }
  })

  const query = searchParams.toString()
  const endpoint = `${API_BASE_URL}/fanfarons${query ? `?${query}` : ''}`
  const response = await fetch(endpoint, { signal })

  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }

  const fanfarons = await response.json()

  return fanfarons.sort((first, second) =>
    first.surnom.localeCompare(second.surnom, 'fr', { sensitivity: 'base' }),
  )
}

export async function fetchFilterOptions(signal) {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  const response = await fetch(`${API_BASE_URL}/filtres`, { signal })

  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }

  return response.json()
}

export async function postProposition(id, signal) {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  const request = `${API_BASE_URL}/proposition?id=${id}`
  const response = await fetch(request, { signal })

  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }

  const guessData = await response.json()

  const hasExpectedShape =
    guessData &&
    typeof guessData === 'object' &&
    fanfaronAttributes.every((attribute) => {
      const result = guessData[attribute.key]
      return (
        result &&
        typeof result === 'object' &&
        'valeur' in result &&
        typeof result.correspond === 'boolean'
      )
    })

  if (!hasExpectedShape) {
    throw new Error('La réponse du serveur ne contient pas les résultats attendus.')
  }

  return guessData
}

export async function startNewGame() {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  const response = await fetch(`${API_BASE_URL}/nouvelleCibleAleatoire`, {
    method: 'POST',
  })

  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }
}
