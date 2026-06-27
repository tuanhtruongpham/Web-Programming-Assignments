const weatherStats = [
  { key: 'feelsLike', label: 'Feels Like', suffix: '°C' },
  { key: 'humidity', label: 'Humidity', suffix: '%' },
  { key: 'pressure', label: 'Pressure', suffix: ' hPa' },
  { key: 'windSpeed', label: 'Wind Speed', suffix: ' m/s' },
];

function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <article className="weather-card">
      <div className="weather-card__summary">
        <div>
          <p className="eyebrow">Current Weather</p>
          <h3>
            {weather.city}, {weather.country}
          </h3>
          <p className="weather-card__description">{weather.description}</p>
        </div>
        <img src={weather.icon} alt={weather.description} />
      </div>

      <div className="weather-card__temperature">
        <span>{weather.temperature}°C</span>
        <p>Last Updated: {weather.lastUpdated}</p>
      </div>

      <div className="weather-card__stats">
        {weatherStats.map((stat) => (
          <div className="weather-stat" key={stat.key}>
            <span>{stat.label}</span>
            <strong>
              {weather[stat.key]}
              {stat.suffix}
            </strong>
          </div>
        ))}
      </div>
    </article>
  );
}

export default WeatherCard;
