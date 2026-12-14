import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
function EditMedicine() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    prescription: false
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Load the selected medicine
  useEffect(() => {
    const controller = new AbortController()

    async function fetchMedicine() {
      try {
        const { data, error: fetchError } = await supabase
  .from('medicines')
  .select('id, name, price, category, prescription')
  .eq('id', id)
  .single()

if (fetchError) {
  throw fetchError
}

if (!data) {
  throw new Error('Medicine not found')
}

        setFormData({
          name: data.name,
          price: String(data.price),
          category: data.category,
          prescription: data.prescription
        })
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

    fetchMedicine()

    return () => controller.abort()
  }, [id])

  // Update form fields
  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: name === 'prescription'
        ? value === 'true'
        : value
    }))
  }

  // Save updated medicine
  async function handleSubmit(event) {
    event.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.category.trim() ||
      formData.price === '' ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0
    ) {
      setError('Please enter valid medicine details.')
      return
    }

    setSaving(true)
    setError('')

  try {
  const { data, error: updateError } = await supabase
    .from('medicines')
    .update({
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category.trim(),
      prescription: formData.prescription
    })
    .eq('id', id)
    .select('id')

  if (updateError) {
    throw updateError
  }

  if (!data || data.length === 0) {
    throw new Error('Medicine update was not permitted or completed')
  }

  navigate('/medicines')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <main><p>Loading medicine...</p></main>
  }

  if (error && !formData.name) {
    return <main><p role="alert">{error}</p></main>
  }

  return (
    <main>
      <h2>Edit Medicine</h2>

      <p>Update the medicine details below.</p>

      {error && <p role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="edit-name">Medicine Name:</label>
          <input
            id="edit-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="edit-price">Price (KES):</label>
          <input
            id="edit-price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="edit-category">Category:</label>
          <input
            id="edit-category"
            name="category"
            type="text"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="edit-prescription">
            Prescription Required:
          </label>
          <select
            id="edit-prescription"
            name="prescription"
            value={String(formData.prescription)}
            onChange={handleChange}
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </div>

        <button type="submit" disabled={saving}>
          {saving ? 'Updating...' : 'Update Medicine'}
        </button>
      </form>
    </main>
  )
}

export default EditMedicine