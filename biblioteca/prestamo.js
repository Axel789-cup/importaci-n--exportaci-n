class Prestamo {
    constructor(fechaPrestamo, fechaDevolucion, libro) {
        this.fechaPrestamo = fechaPrestamo;
        this.fechaDevolucion = fechaDevolucion;
        this.libro = libro;
    }

    mostrarInformacion() {
        console.log("Fecha del préstamo: " + this.fechaPrestamo);
        console.log("Fecha de devolución: " + this.fechaDevolucion);
        console.log("Libro: " + this.libro.titulo);
    }
}

export default Prestamo;