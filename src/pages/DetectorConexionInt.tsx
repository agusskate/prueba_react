
import { useEffect, useState } from 'react';
import './DetectorInternet.css';

export default function DetectorInternet() {
  const [conectado, setConectado] = useState(navigator.onLine);

  useEffect(() => {
    let temporizador: number;
    let cancelado = false;

    const comprobarConexion = async () => {
      if (!navigator.onLine) {
        setConectado(false);
        return;
      }

      try {
        const respuesta = await fetch(
          'https://www.google.com/generate_204',
          {
            method: 'GET',
            cache: 'no-store',
            mode: 'no-cors',
            signal: AbortSignal.timeout(4000)
          }
        );

        if (!cancelado) {
          setConectado(true);
        }
      } catch {
        if (!cancelado) {
          setConectado(false);
        }
      }
    };

    comprobarConexion();

    window.addEventListener('online', comprobarConexion);
    window.addEventListener('offline', comprobarConexion);

    temporizador = window.setInterval(comprobarConexion, 3000);

    return () => {
      cancelado = true;
      window.removeEventListener('online', comprobarConexion);
      window.removeEventListener('offline', comprobarConexion);
      window.clearInterval(temporizador);
    };
  }, []);

  return (
    <div className="detector-pagina">
      <section
        className="detector"
        data-estado={conectado ? 'conectado' : 'desconectado'}
      >
        <span className="detector__punto" aria-hidden="true" />

        <p className="detector__mensaje" role="status" aria-live="polite">
          {conectado ? 'Conectado a Internet' : 'Sin conexión a Internet'}
        </p>

        <p className="detector__ayuda">
          {conectado
            ? 'Conexión disponible'
            : 'No se detecta conexión'}
        </p>
      </section>
    </div>
  );
}
