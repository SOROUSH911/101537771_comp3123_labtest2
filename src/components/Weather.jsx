import WeatherIcon from './WeatherIcon'

function Weather({ data }) {

  if (!data) return null

  const { main, weather, wind, name, sys } = data

  const temp = Math.round(main.temp)
  const feelsLike = Math.round(main.feels_like)
  const desc = weather[0].description
  const icon = weather[0].icon

  return (
    <div className="weather-container">

      <div className="location">
        <h1>{name}</h1>
        <span className="country">{sys.country}</span>
      </div>

      <div className="main-info">
        <WeatherIcon code={icon} />

        <div className="temp-section">
          <span className="temp">{temp}°C</span>
          <span className="desc">{desc}</span>
        </div>
      </div>

      <div className="details">

        <div className="detail-item">
          <span className="label">Feels Like</span>
          <span className="value">{feelsLike}°C</span>
        </div>

        <div className="detail-item">
          <span className="label">Humidity</span>
          <span className="value">{main.humidity}%</span>
        </div>

        <div className="detail-item">
          <span className="label">Wind</span>
          <span className="value">{wind.speed} m/s</span>
        </div>

        <div className="detail-item">
          <span className="label">Pressure</span>
          <span className="value">{main.pressure} hPa</span>
        </div>

      </div>

    </div>
  )
}

export default Weather
