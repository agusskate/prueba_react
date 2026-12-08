function mensaje() {
  return <p>Ejemplo 09: texto escrito dentro de JSX.</p>
}


export default function Ej09(){
  return (
    <div>
      <h1>Ejemplo 09</h1>
      {mensaje()}
    </div>
  );

}
