import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { WeatherPage } from '../WeatherPage'
import { WeatherApiService } from '../../services/weatherApi'

vi.mock('../../services/weatherApi', () => ({
  WeatherApiService: {
    getCurrentWeather: vi.fn(),
  },
  isWeatherError: vi.fn(),
}))

const mockWeatherApiService = vi.mocked(WeatherApiService)
const mockIsWeatherError = vi.fn()

describe('WeatherPage Integration', () => {
  const mockWeatherData = {
    location: {
      name: 'Madrid',
      country: 'Spain',
      lat: 40.4168,
      lon: -3.7038,
      localtime: '2024-01-15 14:30:00',
    },
    current: {
      temp_c: 22,
      temp_f: 71.6,
      condition: {
        text: 'Soleado',
        icon: '//cdn.weatherapi.com/weather/64x64/day/113.png',
        code: 1000,
      },
      humidity: 45,
      wind_kph: 15,
      wind_mph: 9.3,
      feelslike_c: 24,
      feelslike_f: 75.2,
    },
  }

  beforeEach(() => {
    vi.clearAllMocks()
    vi.doMock('../../services/weatherApi', () => ({
      WeatherApiService: {
        getCurrentWeather: mockWeatherApiService.getCurrentWeather,
      },
      isWeatherError: mockIsWeatherError,
    }))
  })

  it('should render the weather page with search form', () => {
    render(<WeatherPage />)
    
    expect(screen.getByText('Weather App')).toBeInTheDocument()
    expect(screen.getByText('Consulta el clima de cualquier ciudad del mundo')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Ingresa el nombre de una ciudad...')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('should show initial state message', () => {
    render(<WeatherPage />)
    
    expect(screen.getByText('Ingresa el nombre de una ciudad para ver el clima')).toBeInTheDocument()
  })

  it('should handle successful weather search', async () => {
    mockWeatherApiService.getCurrentWeather.mockResolvedValue(mockWeatherData)
    mockIsWeatherError.mockReturnValue(false)
    
    render(<WeatherPage />)
    
    const input = screen.getByPlaceholderText('Ingresa el nombre de una ciudad...')
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: 'Madrid' } })
    fireEvent.click(button)
    
    expect(screen.getByText('Consultando el clima...')).toBeInTheDocument()
    
    await waitFor(() => {
      expect(screen.getByText('Madrid, Spain')).toBeInTheDocument()
    })
    
    expect(screen.getByText('22°C')).toBeInTheDocument()
    expect(screen.getByText('Soleado')).toBeInTheDocument()
    expect(screen.getByText('45%')).toBeInTheDocument()
    expect(screen.getByText('15 km/h')).toBeInTheDocument()
  })

  it('should handle API errors', async () => {
    const mockError = new Error('City not found')
    mockWeatherApiService.getCurrentWeather.mockRejectedValue(mockError)
    
    render(<WeatherPage />)
    
    const input = screen.getByPlaceholderText('Ingresa el nombre de una ciudad...')
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: 'InvalidCity' } })
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByText('Error al obtener el clima. Por favor intenta de nuevo.')).toBeInTheDocument()
    })
  })

  it('should handle empty city input', async () => {
    render(<WeatherPage />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByText('Por favor ingresa el nombre de una ciudad')).toBeInTheDocument()
    })
  })
})
