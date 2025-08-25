import { renderHook, act, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useWeather } from '../useWeather'
import { WeatherApiService } from '../../services/weatherApi'

vi.mock('../../services/weatherApi', () => ({
  WeatherApiService: {
    getCurrentWeather: vi.fn(),
  },
  isWeatherError: vi.fn(),
}))

const mockWeatherApiService = vi.mocked(WeatherApiService)

describe('useWeather', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useWeather())
    
    expect(result.current.weather).toBeNull()
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeNull()
  })

  it('should set error when city is empty', async () => {
    const { result } = renderHook(() => useWeather())
    
    await act(async () => {
      await result.current.searchWeather('')
    })
    
    expect(result.current.error).toBe('Por favor ingresa el nombre de una ciudad')
    expect(result.current.loading).toBe(false)
  })

  it('should set error when city is only whitespace', async () => {
    const { result } = renderHook(() => useWeather())
    
    await act(async () => {
      await result.current.searchWeather('   ')
    })
    
    expect(result.current.error).toBe('Por favor ingresa el nombre de una ciudad')
    expect(result.current.loading).toBe(false)
  })

  it('should clear error when clearError is called', () => {
    const { result } = renderHook(() => useWeather())
    
    act(() => {
      result.current.clearError()
    })
    
    expect(result.current.error).toBeNull()
  })

  it('should handle API errors gracefully', async () => {
    const mockError = new Error('Network error')
    mockWeatherApiService.getCurrentWeather.mockRejectedValue(mockError)
    
    const { result } = renderHook(() => useWeather())
    
    await act(async () => {
      await result.current.searchWeather('Madrid')
    })
    
    expect(result.current.error).toBe('Error al obtener el clima. Por favor intenta de nuevo.')
    expect(result.current.loading).toBe(false)
    expect(result.current.weather).toBeNull()
  })
})
