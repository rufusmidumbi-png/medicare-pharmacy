import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Medicines from '../pages/Medicines'

const { deleteMock } = vi.hoisted(() => ({
  deleteMock: vi.fn()
}))

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: () => ({
      delete: () => ({
        eq: () => ({
          select: deleteMock
        })
      })
    })
  }
}))
afterEach(() => {
  vi.restoreAllMocks()
})

vi.mock('../hooks/useMedicines', () => ({
  default: () => ({
    medicines: [
      {
        id: '1',
        name: 'Paracetamol',
        price: 50,
        category: 'Pain Relief',
        prescription: false
      },
      {
        id: '2',
        name: 'Amoxicillin',
        price: 350,
        category: 'Antibiotic',
        prescription: true
      }
    ],
    setMedicines: vi.fn(),
    loading: false,
    error: null
  })
}))

describe('Medicines Page', () => {
  it('displays available medicines', () => {
    render(
      <MemoryRouter>
        <Medicines />
      </MemoryRouter>
    )

    expect(screen.getByText('Paracetamol')).toBeInTheDocument()
    expect(screen.getByText('Amoxicillin')).toBeInTheDocument()
  })

  it('displays medicine prices', () => {
    render(
      <MemoryRouter>
        <Medicines />
      </MemoryRouter>
    )

    expect(screen.getByText(/KES 50/)).toBeInTheDocument()
    expect(screen.getByText(/KES 350/)).toBeInTheDocument()
  })

  it('displays prescription requirements', () => {
    render(
      <MemoryRouter>
        <Medicines />
      </MemoryRouter>
    )

    expect(screen.getByText('Yes')).toBeInTheDocument()
    expect(screen.getByText('No')).toBeInTheDocument()
  })

  it('displays Edit and Delete buttons', () => {
    render(
      <MemoryRouter>
        <Medicines />
      </MemoryRouter>
    )

    expect(
      screen.getAllByText('Edit Medicine')
    ).toHaveLength(2)

    expect(
      screen.getAllByText('Delete Medicine')
    ).toHaveLength(2)
  })
    it('filters medicines by name', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Medicines />
      </MemoryRouter>
    )

    const searchInput = screen.getByPlaceholderText(
      /search by medicine name/i
    )

    await user.type(searchInput, 'Para')

    expect(
      screen.getByText('Paracetamol')
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Amoxicillin')
    ).not.toBeInTheDocument()
  })

  it('displays a message when no medicines match', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Medicines />
      </MemoryRouter>
    )

    const searchInput = screen.getByPlaceholderText(
      /search by medicine name/i
    )

    await user.type(searchInput, 'xyz')

    expect(
      screen.getByText('No medicines available.')
    ).toBeInTheDocument()
  })
    it('deletes a medicine after confirmation', async () => {
  const user = userEvent.setup()

  const confirmMock = vi.spyOn(window, 'confirm')
    .mockReturnValue(true)

  deleteMock.mockResolvedValue({
    data: [{ id: '1' }],
    error: null
  })

  render(
    <MemoryRouter>
      <Medicines />
    </MemoryRouter>
  )

  const deleteButtons = screen.getAllByRole('button', {
    name: /delete medicine/i
  })

  await user.click(deleteButtons[0])

  expect(confirmMock).toHaveBeenCalledWith(
    'Are you sure you want to delete Paracetamol?'
  )

  await waitFor(() => {
    expect(deleteMock).toHaveBeenCalled()
  })
})
})