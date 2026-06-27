const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

function ensureApiKey() {
  if (!API_KEY || API_KEY === 'YOUR_API_KEY') {
    throw new Error('Missing OpenWeatherMap API key. Add VITE_WEATHER_API_KEY to your .env file.');
  }
}

function getWeatherIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function formatDescription(description) {
  if (!description) return 'Not available';
  return description.charAt(0).toUpperCase() + description.slice(1);
}

function createWeatherUrl(endpoint, city) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set('q', city);
  url.searchParams.set('appid', API_KEY);
  url.searchParams.set('units', 'metric');
  return url;
}

async function fetchWeatherEndpoint(endpoint, city) {
  ensureApiKey();

  try {
    const response = await fetch(createWeatherUrl(endpoint, city));

    if (!response.ok) {
      const error = new Error('Weather request failed.');
      error.status = response.status;
      throw error;
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

function transformCurrentWeather(data) {
  return {
    city: data.name,
    country: data.sys?.country,
    temperature: Math.round(data.main?.temp),
    feelsLike: Math.round(data.main?.feels_like),
    humidity: data.main?.humidity,
    pressure: data.main?.pressure,
    windSpeed: data.wind?.speed,
    description: formatDescription(data.weather?.[0]?.description),
    icon: getWeatherIconUrl(data.weather?.[0]?.icon),
    lastUpdated: new Date(data.dt * 1000).toLocaleString([], {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
  };
}

function transformForecast(data) {
  const groupedByDate = data.list.reduce((days, item) => {
    const date = item.dt_txt.split(' ')[0];

    if (!days[date]) {
      days[date] = [];
    }

    days[date].push(item);
    return days;
  }, {});

  return Object.entries(groupedByDate)
    .slice(0, 5)
    .map(([date, items]) => {
      const temperatures = items.map((item) => item.main.temp);
      const middayForecast =
        items.find((item) => item.dt_txt.includes('12:00:00')) ||
        items[Math.floor(items.length / 2)] ||
        items[0];

      return {
        date,
        day: new Date(`${date}T12:00:00`).toLocaleDateString([], { weekday: 'short' }),
        icon: getWeatherIconUrl(middayForecast.weather?.[0]?.icon),
        description: formatDescription(middayForecast.weather?.[0]?.description),
        minTemp: Math.round(Math.min(...temperatures)),
        maxTemp: Math.round(Math.max(...temperatures)),
      };
    });
}

export async function getCurrentWeather(city) {
  const data = await fetchWeatherEndpoint('/weather', city);
  return transformCurrentWeather(data);
}

export async function getForecast(city) {
  const data = await fetchWeatherEndpoint('/forecast', city);
  return transformForecast(data);
}

export async function getWeatherDashboard(city) {
  try {
    const [current, forecast] = await Promise.all([
      getCurrentWeather(city),
      getForecast(city),
    ]);

    return { current, forecast };
  } catch (error) {
    throw error;
  }
}
