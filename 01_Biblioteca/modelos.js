class Libro {
  constructor(titulo, autor, genero, anio) {
    Object.assign(this, { titulo, autor, genero, anio });
  }
}
class Usuario {
  constructor(nombre, documento, telefono) {
    Object.assign(this, { nombre, documento, telefono });
    this.prestamos = [];
  }
  agregarPrestamo(prestamo) { this.prestamos.push(prestamo); }
}
class Prestamo {
  constructor(fechaPrestamo, fechaDevolucion, libro, usuario) {
    Object.assign(this, { fechaPrestamo, fechaDevolucion, libro, usuario });
  }
  mostrar() {
    return `${this.usuario.nombre} solicitó "${this.libro.titulo}" el ${this.fechaPrestamo}; devolución: ${this.fechaDevolucion}.`;
  }
}
module.exports = { Libro, Usuario, Prestamo };
