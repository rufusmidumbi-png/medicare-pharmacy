import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function useMedicines() {
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function fetchMedicines() {
      try {
        setLoading(true)
        setError(null)

        const { data, error: fetchError } = await supabase
          .from('medicines')
          .select('id, name, price, category, prescription')
          .order('id')

        if (!active) return

        if (fetchError) {
          throw fetchError
        }

        setMedicines(data ?? [])
      } catch (err) {
        if (active) {
          setError(err.message)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchMedicines()

    return () => {
      active = false
    }
  }, [])

  return {
    medicines,
    setMedicines,
    loading,
    error
  }
}

export default useMedicines