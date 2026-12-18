class Pedido {
    constructor(fecha, numeroPedido, cliente) {
        this.fecha = fecha;
        this.numeroPedido = numeroPedido;
        this.cliente = cliente;
        this.platos = [];
    }

    agregarPlato(plato) {
        this.platos.push(plato);
    }

    mostrarInformacion() {
        console.log("Número de pedido: " + this.numeroPedido);
        console.log("Fecha: " + this.fecha);
        console.log("Cliente: " + this.cliente.nombre);

        console.log("Platos solicitados:");

        this.platos.forEach(plato => {
            console.log("- " + plato.nombre);
            console.log("  Precio: $" + plato.precio);
        });
    }
}

export default Pedido;