function WeatherIcon({ code }) {

  const src = `https://openweathermap.org/img/wn/${code}@4x.png`

  return (
    <div className="w-icon">
      <img src={src} alt="weather" />
    </div>
  )
}

export default WeatherIcon
