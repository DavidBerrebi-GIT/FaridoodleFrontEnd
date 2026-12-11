import { useState } from 'react'
import { postProposition } from '../api/fanfaronApi'

function useProposition(partieId) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [response, setResponse] = useState(null)

  async function submit(id) {
    setIsSubmitting(true)
    setError('')

    try {
      const result = await postProposition(partieId, id)
      setResponse(result)
      return result
    } catch (error) {
      setError(error instanceof Error ? error.message : 'La proposition a échoué.')
      return null
    } finally {
      setIsSubmitting(false)
    }
  }

  function reset() {
    setError('')
    setResponse(null)
  }

  return { submit, isSubmitting, error, response, reset }
}

export default useProposition
