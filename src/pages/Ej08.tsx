import { useState } from "react";

function Ej08() {
  const [contador, setContador] = useState(0);
    
  function handleClick() {
    setContador(contador + 1);
    console.log(`Contador: ${contador}`);
  }

  return <button onClick={handleClick}>Ejemplo 08: un componente, un mensaje.</button>;
}

export default Ej08
