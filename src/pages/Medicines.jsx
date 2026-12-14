import { useState } from 'react'
import { Link } from 'react-router-dom'
import useMedicines from '../hooks/useMedicines'
import { supabase } from '../lib/supabase'
function Medicines() {
  const { medicines, setMedicines, loading, error } = useMedicines()
  const [search, setSearch] = useState('')
const [deleteError, setDeleteError] = useState('')
const [deletingId, setDeletingId] = useState(null)

async function handleDelete(id, name) {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${name}?`
  )

  if (!confirmed) return

  setDeletingId(id)
  setDeleteError('')

  try {
  const { data, error: deleteError } = await supabase
  .from('medicines')
  .delete()
  .eq('id', id)
  .select('id')

if (deleteError) {
  throw deleteError
}

if (!data || data.length === 0) {
  throw new Error('Medicine deletion was not permitted or completed')
}

    setMedicines((current) =>
      current.filter((medicine) => medicine.id !== id)
    )
  } catch (err) {
    setDeleteError(err.message)
  } finally {
    setDeletingId(null)
  }
}
  const filteredMedicines = medicines.filter((medicine) =>
    medicine.name.toLowerCase().includes(search.toLowerCase())
  )
  if (loading) {
    return <main><p>Loading medicines...</p></main>
  }

  if (error) {
    return <main><p>Error: {error}</p></main>
  }

  return (
    <main>
      <h2>Available Medicines</h2>
{deleteError && (
  <p role="alert">{deleteError}</p>
)}
      <p>
        Browse medicines available at MediCare Pharmacy.
      </p>
<div className="search-container">
  <label htmlFor="medicine-search">
    Search Medicines:
  </label>

  <input
    type="text"
    id="medicine-search"
    placeholder="Search by medicine name..."
    value={search}
    onChange={(event) => setSearch(event.target.value)}
  />
</div>
      <div className="medicine-list">
        {filteredMedicines.length === 0 ? (
          <p>No medicines available.</p>
        ) : (
          filteredMedicines.map((medicine) => (
            <div className="medicine-card" key={medicine.id}>
              <h3>{medicine.name}</h3>

              <p>
                <strong>Price:</strong> KES {medicine.price}
              </p>

              <p>
                <strong>Category:</strong> {medicine.category}
              </p>

              <p>
                <strong>Prescription Required:</strong>{' '}
                {medicine.prescription ? 'Yes' : 'No'}
              </p>

              <Link
                to={`/edit-medicine/${medicine.id}`}
                className="edit-button"

         >
                Edit Medicine
              </Link>
<button
  type="button"
  className="delete-button"
  onClick={() => handleDelete(medicine.id, medicine.name)}
  disabled={deletingId !== null}
>
  {deletingId === medicine.id ? 'Deleting...' : 'Delete Medicine'}
</button>
              </div>
          ))
        )}
      </div>
    </main>
  )
}

export default Medicines