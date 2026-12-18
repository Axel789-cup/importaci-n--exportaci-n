class Usuario {
    constructor(nombre, documento, telefono) {
        this.nombre = nombre;
        this.documento = documento;
        this.telefono = telefono;
        this.prestamos = [];
    }

    agregarPrestamo(prestamo) {
        this.prestamos.push(prestamo);
    }

    mostrarInformacion() {
        console.log("Nombre: " + this.nombre);
        console.log("Documento: " + this.documento);
        console.log("Teléfono: " + this.telefono);

        console.log("Préstamos:");

        this.prestamos.forEach(prestamo => {
            prestamo.mostrarInformacion();
        });
    }
}

export default Usuario;