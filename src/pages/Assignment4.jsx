import ErrorMessage from '../components/ErrorMessage.jsx';
import ForecastSection from '../components/ForecastSection.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import SearchForm from '../components/SearchForm.jsx';
import WeatherCard from '../components/WeatherCard.jsx';
import { useWeather } from '../hooks/useWeather.js';

function Assignment4() {
  const { weather, forecast, loading, error, searchWeather } = useWeather();

  return (
    <section className="page-section weather-page">
      <div className="page-heading weather-page__heading">
        <div>
          <p className="eyebrow">Assignment 4</p>
          <h2>Mini Weather App</h2>
          <p>
            Search for any city to view live temperature, country, humidity, wind speed,
            weather icons, and a compact forecast.
          </p>
        </div>
      </div>

      <SearchForm onSearch={searchWeather} loading={loading} />
      <ErrorMessage message={error} />

      {loading && <LoadingSpinner />}

      {!loading && weather && (
        <div className="weather-results">
          <WeatherCard weather={weather} />
          <ForecastSection forecast={forecast} />
        </div>
      )}

      {!loading && !weather && !error && (
        <div className="empty-state">
          <span aria-hidden="true">🌍</span>
          <h3>Start with a city search</h3>
          <p>Weather details and forecast cards will appear here after a successful search.</p>
        </div>
      )}
    </section>
  );
}

export default Assignment4;
