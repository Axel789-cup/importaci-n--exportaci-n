class Vehiculo {
  constructor(placa, marca, modelo, tipo) {
    Object.assign(this, { placa, marca, modelo, tipo });
  }
}
class Cliente {
  constructor(nombre, documento, telefono) {
    Object.assign(this, { nombre, documento, telefono });
    this.alquileres = [];
  }
}
class Alquiler {
  constructor(fechaInicio, fechaFin, cliente, vehiculo) {
    Object.assign(this, { fechaInicio, fechaFin, cliente, vehiculo });
    cliente.alquileres.push(this);
  }
  mostrar() {
    return `${this.cliente.nombre} alquiló ${this.vehiculo.marca} ${this.vehiculo.modelo} (${this.vehiculo.placa}) desde ${this.fechaInicio} hasta ${this.fechaFin}.`;
  }
}
module.exports = { Vehiculo, Cliente, Alquiler };
