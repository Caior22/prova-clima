export default function WeatherCard({ data }) {
  return (
    <div style={styles.card}>
      <h2>{data.name}</h2>

      <p style={styles.temp}>
        🌡️ Temperatura: {Math.round(data.main.temp)}°C
      </p>

      <p style={styles.feels}>
        🤔 Sensação térmica: {Math.round(data.main.feels_like)}°C
      </p>

      <p style={styles.desc}>
        ☁️ {data.weather[0].description}
      </p>
    </div>
  );
}

const styles = {
  card: {
    marginTop: 20,
    padding: 20,
    borderRadius: 12,
    background: "#f2f2f2",
    textAlign: "center",
    maxWidth: 300,
    marginLeft: "auto",
    marginRight: "auto",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    fontFamily: "Arial",
  },
  temp: {
    fontSize: 22,
    fontWeight: "bold",
    margin: "10px 0",
  },
  feels: {
    fontSize: 18,
    margin: "10px 0",
  },
  desc: {
    textTransform: "capitalize",
    marginTop: 10,
  },
};