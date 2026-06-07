import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar/SearchBar'
import WeatherCard from './components/WeatherCard/WeatherCard'

export default function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (location) => {
    setLoading(true)
    setError(null)
    
    // Mock API call (replace with real API like OpenWeatherMap)
    setTimeout(() => {
      const mockData = {
        city: location,
        temperature: Math.floor(Math.random() * 30) + 10,
        condition: ['Sunny', 'Cloudy', 'Rainy', 'Snowy'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 50) + 30,
        windSpeed: Math.floor(Math.random() * 20) + 5,
      }
      setWeatherData(mockData)
      setLoading(false)
    }, 800)
  }

  return (
    <div className="app-container">
      <h1>Weather Forecast</h1>
      <SearchBar onSearch={handleSearch} />
      
      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}
      {weatherData && !loading && <WeatherCard data={weatherData} />}
    </div>
  )
}