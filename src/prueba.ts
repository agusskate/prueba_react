interface Alumno {
    nombre: string;
    edad: number;
    notas: number[];
    direccion?: {
        calle: string;
        ciudad: string;
        pais: string;
    };
    rol: 'estudiante' | 'profesor' | 'administrativo';
}

const alumno1: Alumno = {
    nombre: 'Juan Pérez',
    edad: 20,
    notas: [8, 9, 7],
    rol: 'estudiante'
};

console.log(alumno1.direccion?.calle ?? 'Dirección no especificada'); // Esto no causará un error, pero imprimirá 'Dirección no especificada' ya que 'direccion' es opcional y no está definida en 'alumno1'.
