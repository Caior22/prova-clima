"use client";

import { useState } from "react";
import SearchBar from "../../components/SearchBar";
import WeatherCard from "../../components/WeatherCard";
import Link from "next/link";

export default function Home() {
  const [weather, setWeather] = useState(null);

  const API_KEY = process.env.NEXT_PUBLIC_WEATHER_KEY;

  const getWeather = async (city) => {
    if (!city) return;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
    );

    const data = await res.json();

    console.log("RESPOSTA API:", data);

    setWeather(data);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Clima App 🌤️</h1>

      <SearchBar onSearch={getWeather} />

      {weather && weather.main && (
        <div style={styles.card}>
          <WeatherCard data={weather} />

          <Link href={`/cidade/${weather.name}`} style={styles.button}>
            Ver detalhes →
          </Link>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    fontFamily: "Arial",
    background: "linear-gradient(135deg, #74ebd5, #acb6e5)",
    minHeight: "100vh",
  },
  title: {
    marginBottom: "20px",
    color: "#fff",
  },
  card: {
    marginTop: "20px",
  },
  button: {
    display: "inline-block",
    marginTop: "15px",
    padding: "12px 22px",
    background: "linear-gradient(135deg, #1e90ff, #00c6ff)",
    color: "white",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};