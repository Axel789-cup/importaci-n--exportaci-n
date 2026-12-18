const { Paciente, Medico, Cita } = require("./modelos");

const paciente1 = new Paciente("María León", "5001", 32, "3009990011");
const paciente2 = new Paciente("Pedro Rojas", "5002", 41, "3109990022");
const medico1 = new Medico("Dra. Elena Ruiz", "9001", "Medicina general", "6028234567");
const medico2 = new Medico("Dr. Felipe Mora", "9002", "Pediatría", "6028345678");

const cita1 = new Cita("2026-12-19", "08:00", "Control general", paciente1, medico1);
const cita2 = new Cita("2026-12-20", "09:30", "Dolor de cabeza", paciente1, medico2);
const cita3 = new Cita("2026-12-20", "10:00", "Chequeo", paciente2, medico1);

console.log("=== SISTEMA DE CITAS MÉDICAS ===");
[ cita1, cita2, cita3 ].forEach(c => console.log(c.mostrar()));
console.log("Citas de", paciente1.nombre, ":", paciente1.citas.length);
console.log("Citas de", medico1.nombre, ":", medico1.citas.length);
