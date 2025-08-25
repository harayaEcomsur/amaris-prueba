export interface WeatherData {
  location: {
    name: string
    country: string
    lat: number
    lon: number
    localtime: string
  }
  current: {
    temp_c: number
    temp_f: number
    condition: {
      text: string
      icon: string
      code: number
    }
    humidity: number
    wind_kph: number
    wind_mph: number
    feelslike_c: number
    feelslike_f: number
  }
}

export interface WeatherError {
  error: {
    code: number
    message: string
  }
}

export type WeatherResponse = WeatherData | WeatherError
