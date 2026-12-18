import Cliente from "./cliente.js";
import Entrenador from "./entrenador.js";
import Rutina from "./rutina.js";

// Crear entrenador
let entrenador1 = new Entrenador(
    "Andrés Gómez",
    "Musculación",
    "3014567890"
);

// Crear rutinas
let rutina1 = new Rutina(
    "Rutina de fuerza",
    "Aumentar masa muscular",
    "60 minutos",
    entrenador1
);

let rutina2 = new Rutina(
    "Rutina de cardio",
    "Mejorar resistencia",
    "40 minutos",
    entrenador1
);

// Agregar rutinas al entrenador
entrenador1.agregarRutina(rutina1);
entrenador1.agregarRutina(rutina2);

// Crear cliente
let cliente1 = new Cliente(
    "Juan Rodríguez",
    "987654",
    "3109876543",
    20
);

// Asignar rutinas al cliente
cliente1.agregarRutina(rutina1);
cliente1.agregarRutina(rutina2);

// Mostrar información
console.log("=== INFORMACIÓN DEL CLIENTE ===");
cliente1.mostrarInformacion();

console.log("=== INFORMACIÓN DEL ENTRENADOR ===");
entrenador1.mostrarInformacion();