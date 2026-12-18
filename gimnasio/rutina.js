class Rutina {
    constructor(nombre, objetivo, duracion, entrenador) {
        this.nombre = nombre;
        this.objetivo = objetivo;
        this.duracion = duracion;
        this.entrenador = entrenador;
    }

    mostrarInformacion() {
        console.log("Nombre de la rutina: " + this.nombre);
        console.log("Objetivo: " + this.objetivo);
        console.log("Duración: " + this.duracion);
        console.log("Entrenador: " + this.entrenador.nombre);
    }
}

export default Rutina;