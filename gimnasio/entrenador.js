class Entrenador {
    constructor(nombre, especialidad, telefono) {
        this.nombre = nombre;
        this.especialidad = especialidad;
        this.telefono = telefono;
        this.rutinas = [];
    }

    agregarRutina(rutina) {
        this.rutinas.push(rutina);
    }

    mostrarInformacion() {
        console.log("Nombre: " + this.nombre);
        console.log("Especialidad: " + this.especialidad);
        console.log("Teléfono: " + this.telefono);
    }
}

export default Entrenador;