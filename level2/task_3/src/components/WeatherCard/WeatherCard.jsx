export default function WeatherCard({ data }) {
    const getWeatherIcon = (condition) => {
      const icons = {
        sunny: '☀️',
        cloudy: '☁️',
        rainy: '🌧️',
        snowy: '❄️'
      }
      return icons[condition.toLowerCase()] || '🌈'
    }
  
    return (
      <div className="weather-card">
        <div className="weather-header">
          <h2>{data.city}</h2>
          <span className="weather-icon">{getWeatherIcon(data.condition)}</span>
        </div>
        <div className="weather-details">
          <div className="temp">{data.temperature}°C</div>
          <div className="info">
            <p>Condition: {data.condition}</p>
            <p>Humidity: {data.humidity}%</p>
            <p>Wind: {data.windSpeed} km/h</p>
          </div>
        </div>
      </div>
    )
  }