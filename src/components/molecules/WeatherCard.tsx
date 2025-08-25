import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { WeatherData } from '@/types/weather'
import { MapPin, Thermometer, Droplets, Wind } from 'lucide-react'

interface WeatherCardProps {
  weather: WeatherData
}

export function WeatherCard({ weather }: WeatherCardProps) {
  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-xl">
            {weather.location.name}, {weather.location.country}
          </CardTitle>
        </div>
        <p className="text-sm text-muted-foreground">
          {formatTime(weather.location.localtime)}
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <img
              src={weather.current.condition.icon}
              alt={weather.current.condition.text}
              className="h-16 w-16"
            />
            <div>
              <div className="text-4xl font-bold">
                {weather.current.temp_c}°C
              </div>
              <div className="text-lg text-muted-foreground">
                {weather.current.condition.text}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Sensación</p>
              <p className="font-medium">{weather.current.feelslike_c}°C</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Humedad</p>
              <p className="font-medium">{weather.current.humidity}%</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Viento</p>
              <p className="font-medium">{weather.current.wind_kph} km/h</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 text-muted-foreground">°F</div>
            <div>
              <p className="text-sm text-muted-foreground">Fahrenheit</p>
              <p className="font-medium">{weather.current.temp_f}°F</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
