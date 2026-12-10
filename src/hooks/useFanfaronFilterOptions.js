import { useCallback, useEffect, useState } from 'react'
import { fetchFilterOptions } from '../api/fanfaronApi'

function useFanfaronFilterOptions() {
  const [options, setOptions] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadOptions() {
      setIsLoading(true)
      setError('')

      try {
        const loadedOptions = await fetchFilterOptions(controller.signal)
        if (!controller.signal.aborted) {
          setOptions(loadedOptions)
          setIsLoading(false)
        }
      } catch (loadError) {
        if (controller.signal.aborted) {
          return
        }

        setError(
          loadError instanceof Error
            ? loadError.message
            : 'Une erreur inattendue est survenue pendant le chargement des filtres.',
        )
        setIsLoading(false)
      }
    }

    loadOptions()

    return () => controller.abort()
  }, [reloadKey])

  const retry = useCallback(() => setReloadKey((key) => key + 1), [])

  return { options, isLoading, error, retry }
}

export default useFanfaronFilterOptions
