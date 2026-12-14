import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

// Mock the medicines hook to avoid real API requests
vi.mock('../hooks/useMedicines', () => ({
  default: () => ({
    medicines: [],
    setMedicines: vi.fn(),
    loading: false,
    error: null
  })
}))

describe('MediCare Pharmacy Navigation', () => {
  it('displays the Home page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', {
        name: /welcome to medicare pharmacy/i
      })
    ).toBeInTheDocument()
  })

  it('navigates to the Medicines page', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )

    await user.click(
      screen.getByRole('link', { name: 'Medicines' })
    )

    expect(
      screen.getByRole('heading', {
        name: /available medicines/i
      })
    ).toBeInTheDocument()
  })

  it('navigates to the Add Medicine page', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )

    await user.click(
      screen.getByRole('link', { name: 'Add Medicine' })
    )

    expect(
      screen.getByRole('heading', {
        name: /add new medicine/i
      })
    ).toBeInTheDocument()
  })
})