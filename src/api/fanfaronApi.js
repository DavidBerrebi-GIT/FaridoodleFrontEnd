import fanfaronAttributes from '../data/fanfaronAttributes'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '')

function getApiUrl(path) {
  if (!API_BASE_URL) {
    throw new Error('Configurez VITE_API_BASE_URL pour joindre le serveur des Fanfaron.')
  }

  return `${API_BASE_URL}${path}`
}

function throwForResponse(response) {
  if (!response.ok) {
    throw new Error(`Le serveur a répondu avec le statut ${response.status}.`)
  }
}

function isDirection(value) {
  return value === -1 || value === 0 || value === 1
}

export async function fetchFanfarons(filters = {}, signal) {
  const searchParams = new URLSearchParams()
  Object.entries(filters).forEach(([attribute, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      searchParams.set(attribute, String(value))
    }
  })

  const query = searchParams.toString()
  const endpoint = `${getApiUrl('/fanfarons')}${query ? `?${query}` : ''}`
  const response = await fetch(endpoint, { signal })
  throwForResponse(response)

  const fanfarons = await response.json()

  return fanfarons.sort((first, second) =>
    first.surnom.localeCompare(second.surnom, 'fr', { sensitivity: 'base' }),
  )
}

export async function fetchFilterOptions(signal) {
  const response = await fetch(getApiUrl('/filtres'), { signal })
  throwForResponse(response)

  const options = await response.json()
  const hasExpectedShape =
    options &&
    typeof options === 'object' &&
    Array.isArray(options.promoEntrante) &&
    options.promoEntrante.every(
      (promo) => typeof promo === 'number' && Number.isFinite(promo),
    ) &&
    Array.isArray(options.pupitre) &&
    options.pupitre.every((pupitre) => typeof pupitre === 'string') &&
    Array.isArray(options.role) &&
    options.role.every((role) => typeof role === 'string')

  if (!hasExpectedShape) {
    throw new Error('La réponse des filtres ne contient pas les options attendues.')
  }

  return options
}

export async function createGame({
  promoMin,
  promoMax,
  pupitre,
  role,
  maxPropositions,
  indiceOrdreSurnom,
}) {
  const response = await fetch(getApiUrl('/parties'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      promoMin,
      promoMax,
      pupitre,
      role,
      maxPropositions,
      indiceOrdreSurnom,
    }),
  })
  throwForResponse(response)

  const game = await response.json()
  const hasExpectedShape =
    game &&
    typeof game === 'object' &&
    ((typeof game.partieId === 'string' && game.partieId.trim() !== '') ||
      (typeof game.partieId === 'number' && Number.isFinite(game.partieId))) &&
    Number.isInteger(game.coupsRestants) &&
    game.coupsRestants === maxPropositions

  if (!hasExpectedShape) {
    throw new Error(
      'La réponse du serveur ne contient pas l’identifiant et le compteur initial attendus.',
    )
  }

  return {
    partieId: String(game.partieId),
    coupsRestants: game.coupsRestants,
  }
}

export async function postProposition(partieId, fanfaronId, signal) {
  const response = await fetch(
    getApiUrl(`/parties/${encodeURIComponent(partieId)}/propositions`),
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fanfaronId }),
      signal,
    },
  )
  throwForResponse(response)

  const guessData = await response.json()
  const hasExpectedShape =
    guessData &&
    typeof guessData === 'object' &&
    ['en_cours', 'gagne', 'perdu'].includes(guessData.etat) &&
    Number.isInteger(guessData.coupsRestants) &&
    guessData.coupsRestants >= -1 &&
    (guessData.etat === 'perdu'
      ? guessData.coupsRestants === 0
      : guessData.etat !== 'en_cours' || guessData.coupsRestants !== 0) &&
    fanfaronAttributes.every((attribute) => {
      const result = guessData[attribute.key]
      if (!result || typeof result !== 'object' || !('valeur' in result)) {
        return false
      }

      if (attribute.key === 'promoEntrante') {
        return (
          typeof result.valeur === 'number' &&
          Number.isFinite(result.valeur) &&
          isDirection(result.directionCible)
        )
      }

      if (attribute.key === 'surnom') {
        return (
          typeof result.valeur === 'string' &&
          (result.directionCible === undefined || isDirection(result.directionCible))
        )
      }

      return typeof result.valeur === 'string' && typeof result.correspond === 'boolean'
    })

  if (!hasExpectedShape) {
    throw new Error('La réponse du serveur ne contient pas les résultats de partie attendus.\n' + JSON.stringify(guessData))
  }

  return guessData
}

export async function fetchGameTarget(partieId, signal) {
  const response = await fetch(
    getApiUrl(`/parties/${encodeURIComponent(partieId)}/cible`),
    { signal },
  )
  throwForResponse(response)

  const target = await response.json()
  const hasExpectedShape =
    target &&
    typeof target === 'object' &&
    typeof target.surnom === 'string' &&
    typeof target.promoEntrante === 'number' &&
    Number.isFinite(target.promoEntrante) &&
    typeof target.pupitre === 'string' &&
    typeof target.role === 'string'

  if (!hasExpectedShape) {
    throw new Error('La réponse du serveur ne contient pas les attributs de la cible attendus.')
  }

  return target
}
