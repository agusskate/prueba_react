import { useState } from "react";

function convertirTemperatura(centigrados: number = 30) {
  if (centigrados < -273.15) {
    return "Error: temperatura demasiado baja";
  }

  return (centigrados * 9 / 5) + 32;
}

export default function Ej10() {
  const [temperatura, setTemperatura] = useState("30");
  const [resultado, setResultado] = useState("");

  function handleClick() {
    const fahrenheit = convertirTemperatura(Number(temperatura));

    setResultado(`Resultado: ${fahrenheit} °F`);
  }

  return (
    <div>
      <h1>Ejemplo 10</h1>

      <input
        type="number"
        value={temperatura}
        onChange={(e) => setTemperatura(e.target.value)}
      />

      <button onClick={handleClick}>Convertir</button>

      <p>{resultado}</p>
    </div>
  );
}