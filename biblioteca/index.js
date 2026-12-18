import Libro from "./libro.js";
import Usuario from "./usuario.js";
import Prestamo from "./prestamo.js";

// Crear libros
let libro1 = new Libro(
    "Harry Potter",
    "J.K. Rowling",
    "Fantasía",
    1997
);

let libro2 = new Libro(
    "El Principito",
    "Antoine de Saint-Exupéry",
    "Fantasía",
    1943
);

// Crear usuario
let usuario1 = new Usuario(
    "Carlos Pérez",
    "123456",
    "3001234567"
);

// Crear préstamos
let prestamo1 = new Prestamo(
    "01/10/2026",
    "10/10/2026",
    libro1
);

let prestamo2 = new Prestamo(
    "02/10/2026",
    "12/10/2026",
    libro2
);

// Agregar préstamos al usuario
usuario1.agregarPrestamo(prestamo1);
usuario1.agregarPrestamo(prestamo2);

// Mostrar información
usuario1.mostrarInformacion();