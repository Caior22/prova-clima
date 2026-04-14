"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Cidade({ params }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = process.env.NEXT_PUBLIC_WEATHER_KEY;

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            params.name
          )}&appid=${API_KEY}&units=metric&lang=pt_br`
        );

        const json = await res.json();
        setData(json);
      } catch (error) {
        console.log("Erro:", error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [params.name, API_KEY]);

  // 🔄 LOADING
  if (loading) {
    return (
      <div style={styles.container}>
        <p>Carregando clima... ⏳</p>
      </div>
    );
  }

  // ❌ ERRO
  if (!data || data.cod !== 200) {
    return (
      <div style={styles.container}>
        <p>Cidade não encontrada ❌</p>

        <Link href="/" style={styles.button}>
          ← Voltar
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>{data.name}</h1>

      <p>🌡️ Temperatura: {Math.round(data.main.temp)}°C</p>
      <p>🤔 Sensação térmica: {Math.round(data.main.feels_like)}°C</p>
      <p>💧 Umidade: {data.main.humidity}%</p>
      <p>💨 Vento: {data.wind.speed} m/s</p>
      <p>🌍 País: {data.sys.country}</p>

      {/* BOTÃO VOLTAR */}
      <Link href="/" style={styles.button}>
        ← Voltar
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    fontFamily: "Arial",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #74ebd5, #acb6e5)",
  },
  button: {
    display: "inline-block",
    marginTop: "20px",
    padding: "10px 15px",
    background: "#333",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
  },
};