class Cliente {
    constructor(nombre, documento, telefono) {
        this.nombre = nombre;
        this.documento = documento;
        this.telefono = telefono;
        this.alquileres = [];
    }

    agregarAlquiler(alquiler) {
        this.alquileres.push(alquiler);
    }

    mostrarInformacion() {
        console.log("Nombre: " + this.nombre);
        console.log("Documento: " + this.documento);
        console.log("Teléfono: " + this.telefono);
    }
}

export default Cliente;