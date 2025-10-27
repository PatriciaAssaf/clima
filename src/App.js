import React, { useState } from "react";
import "./App.css";
import quente from "./assets/quente.jpg";
import frio from "./assets/frio.jpg";

const api = {
  key: "3ee32176fbc4070662893138e0e9dea6",
  base: "https://api.openweathermap.org/data/2.5/",
};

function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState({});

  const search = () => {
    fetch(
      `${api.base}weather?q=${query}&lang=pt_br&units=metric&APPID=${api.key}`
    )
      .then((res) => res.json())
      .then((result) => {
        setWeather(result);
        setQuery("");
        console.log(result);
      });
  };

  const bgImage =
    weather.main && weather.main.temp > 15 ? quente : frio;

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="search-box">
        <input
          type="text"
          placeholder="Digite uma cidade..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={search}>Buscar</button>
      </div>

      {weather.main && (
        <div className="info">
          <h2>{weather.name}</h2>
          <p>{Math.round(weather.main.temp)}°C</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="icon"
          />
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
