class Plato {
  constructor(nombre, categoria, precio, disponible = true) {
    Object.assign(this, { nombre, categoria, precio, disponible });
    this.pedidos = [];
  }
}
class Cliente {
  constructor(nombre, documento, telefono) {
    Object.assign(this, { nombre, documento, telefono });
    this.pedidos = [];
  }
}
class Pedido {
  constructor(fecha, numero, cliente, platos) {
    Object.assign(this, { fecha, numero, cliente, platos });
    cliente.pedidos.push(this);
    platos.forEach(plato => plato.pedidos.push(this));
  }
  mostrar() {
    const detalle = this.platos.map(p => `${p.nombre} ($${p.precio})`).join(", ");
    return `Pedido #${this.numero} | ${this.fecha} | Cliente: ${this.cliente.nombre} | Platos: ${detalle}`;
  }
}
module.exports = { Plato, Cliente, Pedido };
