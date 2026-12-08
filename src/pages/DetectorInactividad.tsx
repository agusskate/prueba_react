import { useEffect, useState } from 'react';
import './DetectorInactividad.css';

const TIEMPO_INACTIVIDAD = 5000;

export default function DetectorInactividad() {
  const [activo, setActivo] = useState(true);

  useEffect(() => {
    let temporizador = window.setTimeout(
      () => setActivo(false),
      TIEMPO_INACTIVIDAD
    );

    const alMoverRaton = () => {
      setActivo(true);
      window.clearTimeout(temporizador);
      temporizador = window.setTimeout(
        () => setActivo(false),
        TIEMPO_INACTIVIDAD
      );
    };

    window.addEventListener('mousemove', alMoverRaton);

    return () => {
      window.removeEventListener('mousemove', alMoverRaton);
      window.clearTimeout(temporizador);
    };
  }, []);

  return (
    <div className="detector-pagina">
      <section className="detector" data-estado={activo ? 'activo' : 'inactivo'}>
        <span className="detector__punto" aria-hidden="true" />
        <p className="detector__mensaje" role="status" aria-live="polite">
          {activo ? 'Usuario activo' : 'Usuario inactivo'}
        </p>
        <p className="detector__ayuda">
          {activo
            ? 'Deja el ratón quieto durante 5 segundos'
            : 'Mueve el ratón para volver'}
        </p>
      </section>
    </div>
  );
}