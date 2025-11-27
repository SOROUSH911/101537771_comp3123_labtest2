import { useState, useEffect, useMemo } from 'react'
import RainBg from './components/RainBg'
import Search from './components/Search'
import Weather from './components/Weather'
import './App.css'

const API_KEY = '22d27c3320057aad870cbf51fc9b1ccd'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

function App() {

  const [city, setCity] = useState('Toronto')
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {

    if (!city) return

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)

      try {
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
        const res = await fetch(url)

        if (!res.ok) {
          throw new Error('City not found')
        }

        const json = await res.json()
        setWeatherData(json)

      } catch (err) {
        setError(err.message)
        setWeatherData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()

  }, [city])

  const rainIntensity = useMemo(() => {

    if (!weatherData) return 1

    const code = weatherData.weather[0].id

    if (code >= 500 && code < 600) {
      if (code >= 502) return 3
      if (code >= 501) return 2
      return 1.5
    }

    if (code >= 200 && code < 300) return 2.5
    if (code >= 600 && code < 700) return 1.8
    if (code >= 300 && code < 400) return 1.2

    return 0.6

  }, [weatherData])

  const handleSearch = (q) => {
    setCity(q)
  }

  return (
    <div className="app">

      <RainBg intensity={rainIntensity} />

      <div className="content">

        <Search onSearch={handleSearch} />

        {loading && (
          <div className="status">loading...</div>
        )}

        {error && (
          <div className="status error">{error}</div>
        )}

        {!loading && !error && weatherData && (
          <Weather data={weatherData} />
        )}

      </div>

    </div>
  )
}

export default App
