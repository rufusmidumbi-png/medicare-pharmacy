import { useState, useEffect } from 'react'

function useMedicines() {
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchMedicines() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(
          'http://localhost:3001/medicines',
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch medicines')
        }

        const data = await response.json()
        setMedicines(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchMedicines()

    return () => controller.abort()
  }, [])

  return { medicines, setMedicines, loading, error }
}

export default useMedicines