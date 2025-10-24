import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      const res = await axios.get(`https://weather-app-backend-4i3o.onrender.com/weather?city=${city}`);
      setWeather(res.data);
      setError("");
    } catch (err) {
      setWeather(null);
      setError("Could not fetch weather for that city.");
    }
  };

  // Dynamic background based on main weather
  const getBackground = () => {
    if (!weather) return "";
    const main = weather.weather[0].main.toLowerCase();
    switch (main) {
      case "clouds":
        return "linear-gradient(to bottom, #d7d2cc, #304352)";
      case "rain":
      case "drizzle":
        return "linear-gradient(to bottom, #4e54c8, #8f94fb)";
      case "thunderstorm":
        return "linear-gradient(to bottom, #373b44, #4286f4)";
      case "snow":
        return "linear-gradient(to bottom, #e6dada, #274046)";
      case "clear":
      default:
        return "linear-gradient(to bottom, #89f7fe, #66a6ff)";
    }
  };

  return (
    <div style={{ background: getBackground(), minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div className="app">
        <h1>🌤 Weather App</h1>

        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>{weather.name}, {weather.sys.country}</h2>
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
    </div>
  );
}

export default App;
