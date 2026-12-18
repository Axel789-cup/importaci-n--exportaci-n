import Plato from "./plato.js";
import Cliente from "./cliente.js";
import Pedido from "./pedido.js";

// Crear platos
let plato1 = new Plato(
    "Hamburguesa",
    "Comida rápida",
    18000,
    true
);

let plato2 = new Plato(
    "Pizza",
    "Comida italiana",
    25000,
    true
);

let plato3 = new Plato(
    "Limonada",
    "Bebida",
    6000,
    true
);

// Crear cliente
let cliente1 = new Cliente(
    "Laura Martínez",
    "456789",
    "3004567890"
);

// Crear pedido
let pedido1 = new Pedido(
    "02/10/2026",
    1001,
    cliente1
);

// Agregar platos al pedido
pedido1.agregarPlato(plato1);
pedido1.agregarPlato(plato2);
pedido1.agregarPlato(plato3);

// Agregar pedido al cliente
cliente1.agregarPedido(pedido1);

// Mostrar información
console.log("=== INFORMACIÓN DEL PEDIDO ===");
pedido1.mostrarInformacion();

console.log("=== INFORMACIÓN DEL CLIENTE ===");
cliente1.mostrarInformacion();