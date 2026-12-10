import { useCallback, useEffect, useState } from 'react'
import { fetchFanfarons } from '../api/fanfaronApi'

function useFanfaronNames(filters) {
  const [fanfarons, setFanfarons] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const { promoEntrante, pupitre, role } = filters

  useEffect(() => {
    const controller = new AbortController()

    async function loadFanfarons() {
      setIsLoading(true)
      setError('')

      try {
        const loadedFanfarons = await fetchFanfarons(
          { promoEntrante, pupitre, role },
          controller.signal,
        )
        if (!controller.signal.aborted) {
          setFanfarons(loadedFanfarons)
          setIsLoading(false)
        }
      } catch (loadError) {
        if (controller.signal.aborted) {
          return
        }

        setError(
          loadError instanceof Error
            ? loadError.message
            : 'Une erreur inattendue est survenue pendant le chargement.',
        )
        setIsLoading(false)
      }
    }

    loadFanfarons()

    return () => controller.abort()
  }, [promoEntrante, pupitre, role, reloadKey])

  const retry = useCallback(() => setReloadKey((key) => key + 1), [])

  return { fanfarons, isLoading, error, retry }
}

export default useFanfaronNames
