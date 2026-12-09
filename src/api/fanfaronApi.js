const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '')

export async function fetchFanfarons(signal) {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}/surnoms`, { signal })
  } catch (error) {
    if (signal?.aborted) {
      throw error
    }

    throw new Error(
      'Impossible de joindre le serveur. Vérifiez son adresse et sa configuration CORS.',
    )
  }

  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }

  let data
  try {
    data = await response.json()
  } catch {
    throw new Error('Le serveur a renvoyé une réponse JSON invalide.')
  }

  if (!Array.isArray(data)) {
    throw new Error('La réponse du serveur doit être une liste de Fanfaron.')
  }

  const fanfarons = data.map((item) => {
    if (typeof item === 'string' && item.trim()) {
      return { id: item, surnom: item }
    }

    if (
      item &&
      typeof item === 'object' &&
      (typeof item.id === 'number' || (typeof item.id === 'string' && item.id.trim())) &&
      typeof item.surnom === 'string' &&
      item.surnom.trim()
    ) {
      return { id: item.id, surnom: item.surnom }
    }

    throw new Error('La liste contient un Fanfaron avec des données invalides.')
  })

  const ids = new Set(fanfarons.map((fanfaron) => fanfaron.id))
  if (ids.size !== fanfarons.length) {
    throw new Error('La liste contient des identifiants de Fanfaron en double.')
  }

  return fanfarons.sort((first, second) =>
    first.surnom.localeCompare(second.surnom, 'fr', { sensitivity: 'base' }),
  )
}
