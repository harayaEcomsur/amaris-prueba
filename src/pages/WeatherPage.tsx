import React from 'react'
import { SearchForm } from '../components/molecules/SearchForm'
import { WeatherCard } from '../components/molecules/WeatherCard'
import { ErrorMessage } from '../components/atoms/ErrorMessage'
import { LoadingSpinner } from '../components/atoms/LoadingSpinner'
import { useWeather } from '../hooks/useWeather'

export function WeatherPage() {
  const { weather, loading, error, searchWeather, clearError } = useWeather()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl text-center flex flex-col items-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">
            Weather App
          </h1>
          <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
            Consulta el clima de cualquier ciudad del mundo
          </p>

          <SearchForm onSearch={searchWeather} loading={loading} />

          <div className="mt-8">
            {loading && (
              <div className="flex flex-col items-center gap-4">
                <LoadingSpinner size="lg" />
                <p className="text-gray-600 dark:text-gray-300">
                  Consultando el clima...
                </p>
              </div>
            )}

            {error && (
              <ErrorMessage
                message={error}
                onClose={clearError}
                className="mx-auto max-w-md"
              />
            )}

            {weather && !loading && (
              <div className="mx-auto">
                <WeatherCard weather={weather} />
              </div>
            )}

            {!weather && !loading && !error && (
              <div className="mx-auto max-w-md rounded-lg border border-dashed border-gray-300 p-8 text-center">
                <div className="mx-auto mb-4 h-16 w-16 text-gray-400">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                    />
                  </svg>
                </div>
                <p className="text-gray-500 dark:text-gray-400">
                  Ingresa el nombre de una ciudad para ver el clima
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
