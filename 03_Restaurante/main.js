const { Plato, Cliente, Pedido } = require("./modelos");

const plato1 = new Plato("Hamburguesa", "Principal", 18000, true);
const plato2 = new Plato("Ensalada", "Entrada", 12000, true);
const plato3 = new Plato("Limonada", "Bebida", 5000, true);
const cliente1 = new Cliente("Valentina Cruz", "3001", "3005556677");
const cliente2 = new Cliente("Juan Torres", "3002", "3116667788");

const pedido1 = new Pedido("2026-12-18", 1, cliente1, [plato1, plato3]);
const pedido2 = new Pedido("2026-12-18", 2, cliente1, [plato2, plato3]);
const pedido3 = new Pedido("2026-12-18", 3, cliente2, [plato1, plato2]);

console.log("=== SISTEMA DE RESTAURANTE ===");
[ pedido1, pedido2, pedido3 ].forEach(p => console.log(p.mostrar()));
console.log("Pedidos del cliente:", cliente1.nombre, cliente1.pedidos.length);
console.log("Pedidos que incluyen", plato1.nombre, ":", plato1.pedidos.length);
