function ForecastCard({ forecast }) {
  return (
    <article className="forecast-card">
      <strong>{forecast.day}</strong>
      <img src={forecast.icon} alt={forecast.description} />
      <p>{forecast.description}</p>
      <div className="forecast-card__temps">
        <span>Min {forecast.minTemp}°C</span>
        <span>Max {forecast.maxTemp}°C</span>
      </div>
    </article>
  );
}

export default ForecastCard;
