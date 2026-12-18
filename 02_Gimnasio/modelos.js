class Cliente {
  constructor(nombre, documento, telefono, edad) {
    Object.assign(this, { nombre, documento, telefono, edad });
    this.rutinas = [];
  }
  asignarRutina(rutina) { this.rutinas.push(rutina); }
}
class Entrenador {
  constructor(nombre, especialidad, telefono) {
    Object.assign(this, { nombre, especialidad, telefono });
    this.rutinas = [];
  }
  agregarRutina(rutina) { this.rutinas.push(rutina); }
}
class Rutina {
  constructor(nombre, objetivo, duracion, entrenador) {
    Object.assign(this, { nombre, objetivo, duracion, entrenador });
    entrenador.agregarRutina(this);
  }
}
module.exports = { Cliente, Entrenador, Rutina };
