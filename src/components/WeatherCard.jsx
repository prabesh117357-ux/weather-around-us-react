import { describeWeather, weatherSymbol } from "../api/weatherApi.js";

export default function WeatherCard({ city, weather, unit }) {
  if (!weather) return null;
  const current = weather.current;
  const temp = unit === "fahrenheit" ? current.temperature_2m * 9 / 5 + 32 : current.temperature_2m;
  const feels = unit === "fahrenheit" ? current.apparent_temperature * 9 / 5 + 32 : current.apparent_temperature;
  const suffix = unit === "fahrenheit" ? "°F" : "°C";
  const today = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric", timeZone: city.timezone }).format(new Date());
  return (
    <section className="weather-panel" aria-live="polite">
      <div className="weather-main">
        <div>
          <p className="eyebrow">CURRENT WEATHER</p>
          <h2>{city.name}, {city.country}</h2>
          <p className="date-line">{today}</p>
          <p className="condition">{describeWeather(current.weather_code)}</p>
        </div>
        <div className="temperature-block">
          <span className="weather-symbol" aria-hidden="true">{weatherSymbol(current.weather_code, current.is_day === 1)}</span>
          <span className="temperature">{Math.round(temp)}<span className="degree">{suffix}</span></span>
        </div>
      </div>
      <div className="metric-row">
        <div className="metric"><span className="metric-icon" aria-hidden="true">◌</span><div><span className="metric-label">Humidity</span><strong>{current.relative_humidity_2m}%</strong></div></div>
        <div className="metric"><span className="metric-icon" aria-hidden="true">↗</span><div><span className="metric-label">Feels like</span><strong>{Math.round(feels)}{suffix}</strong></div></div>
        <div className="metric"><span className="metric-icon" aria-hidden="true">⌁</span><div><span className="metric-label">Wind speed</span><strong>{Math.round(current.wind_speed_10m)} km/h</strong></div></div>
        <div className="metric"><span className="metric-icon" aria-hidden="true">☂</span><div><span className="metric-label">Precipitation</span><strong>{current.precipitation} mm</strong></div></div>
      </div>
      <div className="forecast-heading"><div><p className="eyebrow">COMING UP</p><h3>5-day outlook</h3></div><span className="forecast-note">Daily high and low</span></div>
      <div className="forecast-grid">
        {weather.daily.time.map((day, index) => {
          const date = new Date(`${day}T12:00:00`);
          const label = index === 0 ? "Today" : new Intl.DateTimeFormat("en", { weekday: "short" }).format(date);
          const high = unit === "fahrenheit" ? weather.daily.temperature_2m_max[index] * 9 / 5 + 32 : weather.daily.temperature_2m_max[index];
          const low = unit === "fahrenheit" ? weather.daily.temperature_2m_min[index] * 9 / 5 + 32 : weather.daily.temperature_2m_min[index];
          return <div className="forecast-day" key={day}><span className="forecast-day-name">{label}</span><span className="forecast-icon" aria-hidden="true">{weatherSymbol(weather.daily.weather_code[index])}</span><span className="forecast-range">{Math.round(high)}° <span>{Math.round(low)}°</span></span></div>;
        })}
      </div>
    </section>
  );
}
