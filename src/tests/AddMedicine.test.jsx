import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AddMedicine from '../pages/AddMedicine'

describe('Add Medicine Form', () => {
  it('displays the Add Medicine heading', () => {
    render(
      <MemoryRouter>
        <AddMedicine />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', {
        name: /add new medicine/i
      })
    ).toBeInTheDocument()
  })

  it('displays all required form fields', () => {
    render(
      <MemoryRouter>
        <AddMedicine />
      </MemoryRouter>
    )

    expect(
      screen.getByLabelText(/medicine name/i)
    ).toBeInTheDocument()

    expect(
      screen.getByLabelText(/price/i)
    ).toBeInTheDocument()

    expect(
      screen.getByLabelText(/category/i)
    ).toBeInTheDocument()

    expect(
      screen.getByLabelText(/prescription required/i)
    ).toBeInTheDocument()
  })

  it('displays the Add Medicine button', () => {
    render(
      <MemoryRouter>
        <AddMedicine />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('button', {
        name: /add medicine/i
      })
    ).toBeInTheDocument()
  })
    it('submits a new medicine using POST', async () => {
    const user = userEvent.setup()

    const fetchMock = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValue({
        ok: true,
        json: async () => ({ id: '7' })
      })

    try {
      render(
        <MemoryRouter>
          <AddMedicine />
        </MemoryRouter>
      )

      await user.type(
        screen.getByLabelText(/medicine name/i),
        'Vitamin C'
      )

      await user.type(
        screen.getByLabelText(/price/i),
        '150'
      )

      await user.type(
        screen.getByLabelText(/category/i),
        'Vitamins'
      )

      await user.click(
        screen.getByRole('button', { name: /add medicine/i })
      )

      await waitFor(() => {
        expect(fetchMock).toHaveBeenCalledWith(
          'http://localhost:3001/medicines',
          expect.objectContaining({
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            }
          })
        )
      })

      const [, options] = fetchMock.mock.calls[0]
      const submittedMedicine = JSON.parse(options.body)

      expect(submittedMedicine).toEqual({
        name: 'Vitamin C',
        price: 150,
        category: 'Vitamins',
        prescription: false
      })
    } finally {
      fetchMock.mockRestore()
    }
  })
})