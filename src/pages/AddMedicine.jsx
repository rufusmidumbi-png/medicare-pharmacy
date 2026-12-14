import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
function AddMedicine() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    prescription: false
  })

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
  const { name, value } = event.target

  setFormData((current) => ({
    ...current,
    [name]: name === 'prescription'
      ? value === 'true'
      : value
  }))
}

  async function handleSubmit(event) {
    event.preventDefault()
const { data: { user } } = await supabase.auth.getUser()

if (!user) {
  setError(
    'Administrator login required. Please sign in with your administrator email and password to add medicines.'
  )
  return
}

    if (!formData.name.trim() || !formData.category.trim() ||
        formData.price === '' || Number(formData.price) < 0) {
      setError('Please enter valid medicine details.')
      return
    }

    setSaving(true)
    setError('')

    try {
  const { error: insertError } = await supabase
    .from('medicines')
    .insert([
      {
        name: formData.name.trim(),
        price: Number(formData.price),
        category: formData.category.trim(),
        prescription: formData.prescription
      }
    ])

  if (insertError) {
    throw insertError
  }

  navigate('/medicines')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main>
      <h2>Add New Medicine</h2>

      <p>Enter the medicine details below.</p>

      {error && <p role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Medicine Name:</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="price">Price (KES):</label>
          <input
            id="price"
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
          <label htmlFor="category">Category:</label>
          <input
            id="category"
            name="category"
            type="text"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="prescription">
            Prescription Required:
          </label>
          <select
            id="prescription"
            name="prescription"
            value={String(formData.prescription)}
            onChange={handleChange}
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </div>

        <button type="submit" disabled={saving}>
         {saving ? 'Saving...' : 'Add Medicine'}
        </button>
      </form>
    </main>
  )
}

export default AddMedicine