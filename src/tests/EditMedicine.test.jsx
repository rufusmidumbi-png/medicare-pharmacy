import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import EditMedicine from '../pages/EditMedicine'

// Mock Supabase database operations
const { singleMock, updateSelectMock } = vi.hoisted(() => ({
  singleMock: vi.fn(),
  updateSelectMock: vi.fn()
}))

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: () => ({
          single: singleMock
        })
      }),
      update: () => ({
        eq: () => ({
          select: updateSelectMock
        })
      })
    })
  }
}))

const sampleMedicine = {
  id: 1,
  name: 'Paracetamol',
  price: 50,
  category: 'Pain Relief',
  prescription: false
}

beforeEach(() => {
  vi.resetAllMocks()

  singleMock.mockResolvedValue({
    data: sampleMedicine,
    error: null
  })

  updateSelectMock.mockResolvedValue({
    data: [{ id: 1 }],
    error: null
  })
})

function renderEditMedicine() {
  return render(
    <MemoryRouter initialEntries={['/edit-medicine/1']}>
      <Routes>
        <Route
          path="/edit-medicine/:id"
          element={<EditMedicine />}
        />

        <Route
          path="/medicines"
          element={<p>Medicines Page</p>}
        />
      </Routes>
    </MemoryRouter>
  )
}

describe('Edit Medicine Form', () => {
  it('loads existing medicine details', async () => {
    renderEditMedicine()

    expect(
      await screen.findByDisplayValue('Paracetamol')
    ).toBeInTheDocument()

    expect(
      screen.getByDisplayValue('50')
    ).toBeInTheDocument()

    expect(
      screen.getByDisplayValue('Pain Relief')
    ).toBeInTheDocument()

    expect(singleMock).toHaveBeenCalled()
  })

  it('updates medicine price using Supabase UPDATE', async () => {
    const user = userEvent.setup()

    renderEditMedicine()

    const priceInput = await screen.findByDisplayValue('50')

    await user.clear(priceInput)
    await user.type(priceInput, '80')

    await user.click(
      screen.getByRole('button', {
        name: /update medicine/i
      })
    )

    await waitFor(() => {
      expect(updateSelectMock).toHaveBeenCalled()
    })

    expect(
      await screen.findByText('Medicines Page')
    ).toBeInTheDocument()
  })
})