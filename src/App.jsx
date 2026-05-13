import { useState } from "react";
import "./App.css";

function App() {
  const [ciudad, setCiudad] = useState("");
  const [clima, setClima] = useState(null);
  const [error, setError] = useState("");

  const buscarClima = async () => {
    try {
      const apiKey = "692031fd505a381f13a7625887fbe66b";

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

      const respuesta = await fetch(url);
      const datos = await respuesta.json();

      console.log(datos);

      if (datos.cod !== 200) {
        setError("Ciudad no encontrada");
        setClima(null);
        return;
      }

      setClima(datos);
      setError("");
    } catch (err) {
      setError("Ocurrió un error");
    }
  };

  return (
    <div className="container">
      <h1>App del Clima</h1>

      <input
        type="text"
        placeholder="Escribe una ciudad"
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
      />

      <button onClick={buscarClima}>Buscar</button>

      {error && <p>{error}</p>}

      {clima && (
        <div className="card">
          <h2>{clima.name}</h2>
          <h3>{clima.main.temp}°C</h3>
          <p>{clima.weather[0].description}</p>
          <p>Humedad: {clima.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}

export default App;