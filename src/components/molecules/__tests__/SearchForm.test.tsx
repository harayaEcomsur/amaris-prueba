import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { SearchForm } from '../SearchForm'

describe('SearchForm', () => {
  const mockOnSearch = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders search input and button', () => {
    render(<SearchForm onSearch={mockOnSearch} loading={false} />)
    
    expect(screen.getByPlaceholderText('Ingresa el nombre de una ciudad...')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('calls onSearch when form is submitted with valid city', async () => {
    render(<SearchForm onSearch={mockOnSearch} loading={false} />)
    
    const input = screen.getByPlaceholderText('Ingresa el nombre de una ciudad...')
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: 'Madrid' } })
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('Madrid')
    })
  })

  it('does not call onSearch when city is empty', () => {
    render(<SearchForm onSearch={mockOnSearch} loading={false} />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    expect(mockOnSearch).not.toHaveBeenCalled()
  })

  it('shows loading spinner when loading is true', () => {
    render(<SearchForm onSearch={mockOnSearch} loading={true} />)
    
    expect(screen.getByRole('button')).toBeDisabled()
    expect(screen.getByRole('button').querySelector('.animate-spin')).toBeInTheDocument()
  })

  it('disables input and button when loading', () => {
    render(<SearchForm onSearch={mockOnSearch} loading={true} />)
    
    const input = screen.getByPlaceholderText('Ingresa el nombre de una ciudad...')
    const button = screen.getByRole('button')
    
    expect(input).toBeDisabled()
    expect(button).toBeDisabled()
  })

  it('trims whitespace from city input', async () => {
    render(<SearchForm onSearch={mockOnSearch} loading={false} />)
    
    const input = screen.getByPlaceholderText('Ingresa el nombre de una ciudad...')
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: '  Barcelona  ' } })
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('Barcelona')
    })
  })
})
