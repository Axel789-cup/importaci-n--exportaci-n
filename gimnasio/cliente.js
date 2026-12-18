class Cliente {
    constructor(nombre, documento, telefono, edad) {
        this.nombre = nombre;
        this.documento = documento;
        this.telefono = telefono;
        this.edad = edad;
        this.rutinas = [];
    }

    agregarRutina(rutina) {
        this.rutinas.push(rutina);
    }

    mostrarInformacion() {
        console.log("Nombre: " + this.nombre);
        console.log("Documento: " + this.documento);
        console.log("Teléfono: " + this.telefono);
        console.log("Edad: " + this.edad);

        console.log("Rutinas asignadas:");

        this.rutinas.forEach(rutina => {
            rutina.mostrarInformacion();
        });
    }
}

export default Cliente;