import { useState, useCallback } from 'react'
import type { WeatherData, WeatherResponse } from '../types/weather'
import { WeatherApiService, isWeatherError } from '../services/weatherApi'

interface UseWeatherReturn {
  weather: WeatherData | null
  loading: boolean
  error: string | null
  searchWeather: (city: string) => Promise<void>
  clearError: () => void
}

export function useWeather(): UseWeatherReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchWeather = useCallback(async (city: string) => {
    if (!city.trim()) {
      setError('Por favor ingresa el nombre de una ciudad')
      return
    }

    setLoading(true)
    setError(null)
    setWeather(null)

    try {
      const response: WeatherResponse = await WeatherApiService.getCurrentWeather(city)
      
      if (isWeatherError(response)) {
        setError(response.error.message || 'Ciudad no encontrada')
        return
      }

      setWeather(response)
    } catch (err) {
      setError('Error al obtener el clima. Por favor intenta de nuevo.')
      console.error('Error in searchWeather:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    weather,
    loading,
    error,
    searchWeather,
    clearError,
  }
}
