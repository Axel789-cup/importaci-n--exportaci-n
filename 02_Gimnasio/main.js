const { Cliente, Entrenador, Rutina } = require("./modelos");

const entrenador1 = new Entrenador("Carlos Mora", "Fuerza", "3001112233");
const entrenador2 = new Entrenador("Ana López", "Resistencia", "3102223344");
const rutina1 = new Rutina("Fuerza básica", "Mejorar fuerza general", "4 semanas", entrenador1);
const rutina2 = new Rutina("Cardio inicial", "Mejorar resistencia", "3 semanas", entrenador2);
const cliente1 = new Cliente("Sofía Díaz", "2001", "3203334455", 25);
const cliente2 = new Cliente("Mateo Gil", "2002", "3154445566", 28);

cliente1.asignarRutina(rutina1);
cliente1.asignarRutina(rutina2);
cliente2.asignarRutina(rutina1);

console.log("=== SISTEMA DE GIMNASIO ===");
[cliente1, cliente2].forEach(c => {
  console.log(`Cliente: ${c.nombre} | Documento: ${c.documento} | Edad: ${c.edad}`);
  c.rutinas.forEach(r => console.log(`  Rutina: ${r.nombre} | Objetivo: ${r.objetivo} | Duración: ${r.duracion} | Entrenador: ${r.entrenador.nombre}`));
});
console.log("Rutinas del entrenador:", entrenador1.nombre, entrenador1.rutinas.map(r => r.nombre));
