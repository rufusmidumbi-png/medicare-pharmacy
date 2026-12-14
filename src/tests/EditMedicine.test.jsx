import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import EditMedicine from '../pages/EditMedicine'

afterEach(() => {
  vi.restoreAllMocks()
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
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        id: '1',
        name: 'Paracetamol',
        price: 50,
        category: 'Pain Relief',
        prescription: false
      })
    })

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
  })

  it('updates medicine price using PATCH', async () => {
    const user = userEvent.setup()

    const fetchMock = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: '1',
          name: 'Paracetamol',
          price: 50,
          category: 'Pain Relief',
          prescription: false
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({})
      })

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
      expect(fetchMock).toHaveBeenCalledWith(
        'http://localhost:3001/medicines/1',
        expect.objectContaining({
          method: 'PATCH'
        })
      )
    })

    const patchCall = fetchMock.mock.calls.find(
      ([, options]) => options?.method === 'PATCH'
    )

    expect(patchCall).toBeDefined()

    const updatedMedicine = JSON.parse(patchCall[1].body)

    expect(updatedMedicine.price).toBe(80)

    expect(
      await screen.findByText('Medicines Page')
    ).toBeInTheDocument()
  })
})