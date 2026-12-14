import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from '../pages/Home'

describe('MediCare Pharmacy Home Page', () => {
  it('displays the welcome heading', () => {
    render(<Home />)

    expect(
      screen.getByRole('heading', {
        name: /welcome to medicare pharmacy/i
      })
    ).toBeInTheDocument()
  })

  it('displays the pharmacy services', () => {
    render(<Home />)

    expect(
      screen.getByText(/browse available medicines/i)
    ).toBeInTheDocument()

    expect(
      screen.getByText(/search for medicines/i)
    ).toBeInTheDocument()

    expect(
      screen.getByText(/add new medicines/i)
    ).toBeInTheDocument()
  })

  it('displays the educational disclaimer', () => {
    render(<Home />)

    expect(
      screen.getByText(/this application is for educational purposes only/i)
    ).toBeInTheDocument()
  })
})