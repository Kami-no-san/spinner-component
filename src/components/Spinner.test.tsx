import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Spinner } from './Spinner'
import '@testing-library/jest-dom' // This helps the computer understand "toBeInTheDocument"

describe('Spinner Component', () => {
  it('renders with default props', () => {
    render(<Spinner />)
    const spinner = screen.getByRole('status')
    expect(spinner).toBeInTheDocument()
    // Matching your default: w-6 h-6 and text-blue-600
    expect(spinner).toHaveClass('animate-spin', 'w-6', 'h-6', 'text-blue-600')
  })

  it('renders with success color', () => {
    render(<Spinner color="success" />)
    const spinner = screen.getByRole('status')
    expect(spinner).toHaveClass('text-green-600')
  })

  it('renders with large size', () => {
    render(<Spinner size="large" />)
    const spinner = screen.getByRole('status')
    expect(spinner).toHaveClass('w-8 h-8')
  })

  it('renders with custom className', () => {
    render(<Spinner className="opacity-50" />)
    const spinner = screen.getByRole('status')
    expect(spinner).toHaveClass('opacity-50')
  })
})