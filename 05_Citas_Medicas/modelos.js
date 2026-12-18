class Paciente {
  constructor(nombre, documento, edad, telefono) {
    Object.assign(this, { nombre, documento, edad, telefono });
    this.citas = [];
  }
}
class Medico {
  constructor(nombre, documento, especialidad, telefono) {
    Object.assign(this, { nombre, documento, especialidad, telefono });
    this.citas = [];
  }
}
class Cita {
  constructor(fecha, hora, motivo, paciente, medico) {
    Object.assign(this, { fecha, hora, motivo, paciente, medico });
    paciente.citas.push(this);
    medico.citas.push(this);
  }
  mostrar() {
    return `Cita: ${this.fecha} a las ${this.hora} | Paciente: ${this.paciente.nombre} (${this.paciente.documento}) | Médico: ${this.medico.nombre} - ${this.medico.especialidad} | Motivo: ${this.motivo}`;
  }
}
module.exports = { Paciente, Medico, Cita };
