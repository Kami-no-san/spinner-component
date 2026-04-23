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

  it('renders with mini size', () => {
    render(<Spinner size="mini" />)
    const spinner = screen.getByRole('status')
    expect(spinner).toHaveClass('w-4 h-4')
  })

  it('renders with warning color', () => {
    render(<Spinner color="warning" />)
    const spinner = screen.getByRole('status')
    expect(spinner).toHaveClass('text-yellow-600')
  })

  it('renders with error color', () => {
    render(<Spinner color="error" />)
    const spinner = screen.getByRole('status')
    expect(spinner).toHaveClass('text-red-600')
  })

  it('handles null className gracefully', () => {
    render(<Spinner className={null} />)
    const spinner = screen.getByRole('status')
    expect(spinner).toBeInTheDocument()
    expect(spinner).toHaveClass('animate-spin', 'w-6', 'h-6', 'text-blue-600')
  })

  it('handles undefined className gracefully', () => {
    render(<Spinner className={undefined} />)
    const spinner = screen.getByRole('status')
    expect(spinner).toBeInTheDocument()
    expect(spinner).toHaveClass('animate-spin', 'w-6', 'h-6', 'text-blue-600')
  })

  it('has proper accessibility attributes', () => {
    render(<Spinner />)
    const spinner = screen.getByRole('status')
    expect(spinner).toHaveAttribute('aria-label', 'Loading')
    expect(spinner).toHaveAttribute('aria-live', 'polite')
    expect(spinner).toHaveAttribute('aria-busy', 'true')
  })

  it('renders SVG element with correct attributes', () => {
    render(<Spinner />)
    const svg = screen.getByRole('status').querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveClass('w-full h-full')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'none')
  })
})