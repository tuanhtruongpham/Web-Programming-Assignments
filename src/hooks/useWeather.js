import { useState } from 'react';
import { getWeatherDashboard } from '../services/weatherService.js';

function getFriendlyError(error) {
  const status = error.status || error.response?.status;

  if (status === 404) {
    return 'We could not find that city. Please check the spelling and try again.';
  }

  if (status === 401) {
    return 'The weather API key is invalid. Please update VITE_WEATHER_API_KEY in your .env file.';
  }

  if (error.message?.includes('Missing OpenWeatherMap API key')) {
    return error.message;
  }

  return 'Something went wrong while fetching the weather. Please try again in a moment.';
}

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchWeather = async (city) => {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError('Please enter a city name before searching.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await getWeatherDashboard(trimmedCity);
      setWeather(result.current);
      setForecast(result.forecast);
    } catch (requestError) {
      setWeather(null);
      setForecast([]);
      setError(getFriendlyError(requestError));
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    forecast,
    loading,
    error,
    searchWeather,
  };
}
