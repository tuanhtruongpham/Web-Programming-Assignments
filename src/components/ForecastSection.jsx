import ForecastCard from './ForecastCard.jsx';

function ForecastSection({ forecast }) {
  if (!forecast.length) return null;

  return (
    <section className="forecast-section" aria-labelledby="forecast-heading">
      <div className="section-title-row">
        <div>
          <p className="eyebrow">Forecast</p>
          <h3 id="forecast-heading">5-Day Outlook</h3>
        </div>
      </div>

      <div className="forecast-grid">
        {forecast.map((day) => (
          <ForecastCard key={day.date} forecast={day} />
        ))}
      </div>
    </section>
  );
}

export default ForecastSection;
