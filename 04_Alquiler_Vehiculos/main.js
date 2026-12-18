const { Vehiculo, Cliente, Alquiler } = require("./modelos");

const vehiculo1 = new Vehiculo("ABC123", "Renault", "Sandero", "Automóvil");
const vehiculo2 = new Vehiculo("XYZ789", "Yamaha", "FZ", "Motocicleta");
const cliente1 = new Cliente("Andrés Peña", "4001", "3007778899");
const cliente2 = new Cliente("Camila Soto", "4002", "3108889900");

const alquiler1 = new Alquiler("2026-12-18", "2026-12-20", cliente1, vehiculo1);
const alquiler2 = new Alquiler("2026-12-21", "2026-12-22", cliente1, vehiculo2);
const alquiler3 = new Alquiler("2026-12-19", "2026-12-23", cliente2, vehiculo2);

console.log("=== SISTEMA DE ALQUILER DE VEHÍCULOS ===");
[alquiler1, alquiler2, alquiler3].forEach(a => console.log(a.mostrar()));
console.log("Alquileres de", cliente1.nombre, ":", cliente1.alquileres.length);
