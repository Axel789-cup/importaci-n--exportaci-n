class Alquiler {
    constructor(fechaInicio, fechaFinalizacion, cliente, vehiculo) {
        this.fechaInicio = fechaInicio;
        this.fechaFinalizacion = fechaFinalizacion;
        this.cliente = cliente;
        this.vehiculo = vehiculo;
    }

    mostrarInformacion() {
        console.log("Fecha de inicio: " + this.fechaInicio);
        console.log("Fecha de finalización: " + this.fechaFinalizacion);
        console.log("Cliente: " + this.cliente.nombre);

        console.log("Vehículo alquilado:");
        this.vehiculo.mostrarInformacion();
    }
}

export default Alquiler;