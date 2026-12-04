const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function fetchWeather(city, signal) {
  const query = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    daily: "temperature_2m_max,temperature_2m_min,weather_code",
    timezone: "auto",
    forecast_days: "5",
  });
  const response = await fetch(`${FORECAST_URL}?${query}`, { signal });
  if (!response.ok) throw new Error("Weather could not be loaded. Please try again.");
  return response.json();
}

export function describeWeather(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return ["", "Mostly clear", "Partly cloudy", "Overcast"][code];
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "Rain showers";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snow";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Mixed conditions";
}

export function weatherSymbol(code, isDay = true) {
  if (code === 0) return isDay ? "☀" : "☾";
  if ([1, 2].includes(code)) return "🌤";
  if ([3, 45, 48].includes(code)) return "☁";
  if ([51, 53, 55, 56, 57].includes(code)) return "🌦";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄";
  if ([95, 96, 99].includes(code)) return "⛈";
  return "☁";
}
