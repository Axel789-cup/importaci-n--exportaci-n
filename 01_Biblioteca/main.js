const { Libro, Usuario, Prestamo } = require("./modelos");

const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", "Novela", 1967);
const libro2 = new Libro("El principito", "Antoine de Saint-Exupéry", "Fábula", 1943);
const usuario1 = new Usuario("Laura Pérez", "1001", "3001234567");
const usuario2 = new Usuario("Daniel Ruiz", "1002", "3107654321");

const prestamo1 = new Prestamo("2026-12-01", "2026-12-15", libro1, usuario1);
const prestamo2 = new Prestamo("2026-12-03", "2026-12-17", libro2, usuario1);
const prestamo3 = new Prestamo("2026-12-04", "2026-12-18", libro1, usuario2);
[prestamo1, prestamo2, prestamo3].forEach(p => p.usuario.agregarPrestamo(p));

console.log("=== SISTEMA DE BIBLIOTECA ===");
console.log("Libros:", libro1, libro2);
console.log("Usuarios:", usuario1, usuario2);
[prestamo1, prestamo2, prestamo3].forEach(p => console.log(p.mostrar()));
