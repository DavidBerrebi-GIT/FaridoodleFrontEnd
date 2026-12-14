import { useState } from 'react'
import { postProposition } from '../api/fanfaronApi'

function useProposition(partieId) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function submit(id) {
    setIsSubmitting(true)
    setError('')

    try {
      const result = await postProposition(partieId, id)
      return result
    } catch (error) {
      setError(error instanceof Error ? error.message : 'La proposition a échoué.')
      return null
    } finally {
      setIsSubmitting(false)
    }
  }

  return { submit, isSubmitting, error }
}

export default useProposition
