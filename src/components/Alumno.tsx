
interface AlumnoProps {
    nombre: string;
    edad: number;
}

function Alumno({ nombre, edad }: AlumnoProps) {
    return (
        <div>
            <h2>{nombre}</h2>
            <p>Edad: {edad}</p>
        </div>
    );
}

export default Alumno;
