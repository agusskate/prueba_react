//
const nombres = [{id: 2, "nombre": "Juan", "dificultad": 8  }, {"id": 6, "nombre": "María", "dificultad": 2}, {"id": 4, "nombre": "Pedro", "dificultad": 3}, {"id": 5, "nombre": "Ana", "dificultad": 4}];

function Ej11() {
  return (
    <div>
      <h1>Ejemplo 11</h1>
      <ul>
        {nombres.map((persona, index) => (
          //si la nota es menor a 5  texto amarillo, si es mayor o igual a 5 texto verde
          <li key={index} style={{ color: persona.dificultad < 5 ? 'yellow' : 'green' }}>
            {persona.nombre} - Dificultad: {persona.dificultad}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Ej11
