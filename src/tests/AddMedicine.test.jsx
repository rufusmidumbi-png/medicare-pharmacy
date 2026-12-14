import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AddMedicine from '../pages/AddMedicine'

// Mock Supabase without connecting to the real database
const { insertMock, getUserMock } = vi.hoisted(() => ({
  insertMock: vi.fn(),
  getUserMock: vi.fn()
}))

vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      getUser: getUserMock
    },
    from: () => ({
      insert: insertMock
    })
  }
}))

beforeEach(() => {
  vi.clearAllMocks()

  getUserMock.mockResolvedValue({
    data: {
      user: { id: 'test-admin-id' }
    },
    error: null
  })

  insertMock.mockResolvedValue({
    data: null,
    error: null
  })
})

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

  it('submits a new medicine using Supabase INSERT', async () => {
    const user = userEvent.setup()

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
      screen.getByRole('button', {
        name: /add medicine/i
      })
    )

    await waitFor(() => {
      expect(insertMock).toHaveBeenCalledWith([
        {
          name: 'Vitamin C',
          price: 150,
          category: 'Vitamins',
          prescription: false
        }
      ])
    })
  })
})