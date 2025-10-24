import { useState, useMemo } from "react";
import axios from "axios";
import { countriesData } from "./data";
import "./App.css";

function App() {
  const [tab, setTab] = useState("search");
  const [cityInput, setCityInput] = useState("");

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const countries = useMemo(() => countriesData, []);

  const normalizeCityName = (name) => {
    return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  const handleCountryChange = (e) => {
    const country = countries.find((c) => c.name === e.target.value);
    setSelectedCountry(e.target.value);
    setStates(country?.states || []);
    setSelectedState("");
    setCities([]);
    setSelectedCity("");
  };

  const handleStateChange = (e) => {
    const state = states.find((s) => s.name === e.target.value);
    setSelectedState(e.target.value);
    setCities(state?.cities || []);
    setSelectedCity("");
  };

  const handleCityChange = (e) => setSelectedCity(e.target.value);

  const fetchWeather = async (cityName) => {
    if (!cityName) {
      setError("Please provide a city");
      return;
    }
    try {
      const normalized = normalizeCityName(cityName);
      const res = await axios.get(
        `https://weather-app-backend-4i3o.onrender.com/weather?city=${normalized}`
      );
      setWeather(res.data);
      setError("");
    } catch (err) {
      setWeather(null);
      setError("Could not fetch weather for that city.");
    }
  };

  return (
    <div className="app">
      <h1 className="title">🌤 Weather App</h1>

      {/* Tabs */}
      <div className="tabs">
        <div
          className={`tab ${tab === "search" ? "active" : ""}`}
          onClick={() => setTab("search")}
        >
          Search by City
        </div>
        <div
          className={`tab ${tab === "dropdown" ? "active" : ""}`}
          onClick={() => setTab("dropdown")}
        >
          Select from Dropdown
        </div>
      </div>

      {/* Search */}
      {tab === "search" && (
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter city name..."
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
          />
          <button onClick={() => fetchWeather(cityInput)}>Get Weather</button>
        </div>
      )}

      {/* Dropdown */}
      {tab === "dropdown" && (
        <div className="input-section">
          <select value={selectedCountry} onChange={handleCountryChange}>
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={selectedState}
            onChange={handleStateChange}
            disabled={!states.length}
          >
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            value={selectedCity}
            onChange={handleCityChange}
            disabled={!cities.length}
          >
            <option value="">Select City</option>
            {cities.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <button onClick={() => fetchWeather(selectedCity)}>Get Weather</button>
        </div>
      )}

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card animate-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <p>🌡 Temperature: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬 Wind: {weather.wind.speed} m/s</p>
          <p>🌈 Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
