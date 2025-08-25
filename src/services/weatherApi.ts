import type { WeatherResponse } from '../types/weather'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'YOUR_API_KEY'
const BASE_URL = import.meta.env.VITE_WEATHER_API_BASE_URL || 'http://api.weatherapi.com/v1'

export class WeatherApiService {
  private static async makeRequest<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('Error fetching weather data:', error)
      throw error
    }
  }

  static async getCurrentWeather(city: string): Promise<WeatherResponse> {
    const endpoint = `/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no&lang=es`
    return this.makeRequest<WeatherResponse>(endpoint)
  }
}

export function isWeatherError(response: WeatherResponse): response is WeatherResponse & { error: any } {
  return 'error' in response
}
