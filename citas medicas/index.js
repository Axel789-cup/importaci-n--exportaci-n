import Paciente from "./paciente.js";
import Medico from "./medico.js";
import Cita from "./cita.js";

// Crear paciente
let paciente1 = new Paciente(
    "Daniel López",
    "123789",
    25,
    "3151234567"
);

// Crear médico
let medico1 = new Medico(
    "María Torres",
    "456123",
    "Medicina general",
    "3204561237"
);

// Crear cita
let cita1 = new Cita(
    "02/10/2026",
    "10:30 AM",
    "Dolor de cabeza",
    paciente1,
    medico1
);

// Agregar cita al paciente
paciente1.agregarCita(cita1);

// Mostrar información
console.log("=== INFORMACIÓN DEL PACIENTE ===");
paciente1.mostrarInformacion();

console.log("=== INFORMACIÓN DEL MÉDICO ===");
medico1.mostrarInformacion();

console.log("=== INFORMACIÓN DE LA CITA ===");
cita1.mostrarInformacion();

