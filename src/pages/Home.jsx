import { useEffect, useState } from "react";
import { fetchWeather } from "../api/weatherApi.js";
import { CITIES } from "../data/cities.js";
import WeatherCard from "../components/WeatherCard.jsx";

const CITY_KEY = "weather-around-us-city";
const UNIT_KEY = "weather-around-us-unit";
function savedCity() {
  const name = localStorage.getItem(CITY_KEY);
  return CITIES.find((city) => city.name === name) ?? CITIES[0];
}

export default function Home() {
  const [city, setCity] = useState(savedCity);
  const [unit, setUnit] = useState(() => localStorage.getItem(UNIT_KEY) || "celsius");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetchWeather(city, controller.signal)
      .then((data) => setWeather({ ...data, timezone: data.timezone }))
      .catch((err) => { if (err.name !== "AbortError") setError(err.message || "Something went wrong."); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [city]);

  function changeCity(event) {
    const next = CITIES.find((item) => item.name === event.target.value);
    if (next) { setCity(next); localStorage.setItem(CITY_KEY, next.name); }
  }
  function changeUnit(event) {
    const next = event.target.checked ? "fahrenheit" : "celsius";
    setUnit(next);
    localStorage.setItem(UNIT_KEY, next);
  }

  return (
    <div className="home-page">
      <section className="welcome-row">
        <div><p className="eyebrow">YOUR LOCAL WEATHER BOARD</p><h1>A little look at the sky.</h1><p className="intro-copy">Current conditions and the next few days, all in one place.</p></div>
        <div className="controls-card">
          <label htmlFor="city-select">Choose a city</label>
          <select id="city-select" value={city.name} onChange={changeCity}>
            {CITIES.map((item) => <option key={item.name} value={item.name}>{item.name}, {item.country}</option>)}
          </select>
          <div className="unit-choice"><span>°C</span><label className="switch"><input type="checkbox" checked={unit === "fahrenheit"} onChange={changeUnit} aria-label="Use Fahrenheit" /><span className="slider" /></label><span>°F</span><span className="saved-label">Saved on this device</span></div>
        </div>
      </section>
      {loading && <div className="status-card" role="status"><span className="loading-dot" /> Checking the latest weather for {city.name}…</div>}
      {error && <div className="error-card" role="alert"><strong>Could not load the weather.</strong><span>{error}</span><button className="text-button" onClick={() => setCity({ ...city })}>Try again</button></div>}
      {!loading && !error && <WeatherCard city={{ ...city, timezone: weather?.timezone }} weather={weather} unit={unit} />}
      <p className="data-note">Weather data from Open-Meteo. Forecast values may change as new model data becomes available.</p>
    </div>
  );
}
