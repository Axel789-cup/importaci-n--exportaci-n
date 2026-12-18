import Vehiculo from "./vehiculo.js";
import Cliente from "./cliente.js";
import Alquiler from "./alquiler.js";

// Crear vehículos
let vehiculo1 = new Vehiculo(
    "ABC123",
    "Toyota",
    "Corolla",
    "Sedán"
);

let vehiculo2 = new Vehiculo(
    "XYZ789",
    "Mazda",
    "CX-5",
    "Camioneta"
);

// Crear cliente
let cliente1 = new Cliente(
    "Pedro Gómez",
    "789456",
    "3127894561"
);

// Crear alquiler
let alquiler1 = new Alquiler(
    "02/10/2026",
    "07/10/2026",
    cliente1,
    vehiculo1
);

// Agregar alquiler al cliente
cliente1.agregarAlquiler(alquiler1);

// Mostrar información
console.log("=== INFORMACIÓN DEL CLIENTE ===");
cliente1.mostrarInformacion();

console.log("=== INFORMACIÓN DEL ALQUILER ===");
alquiler1.mostrarInformacion();