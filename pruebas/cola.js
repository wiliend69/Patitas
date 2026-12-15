const Cola = require('../src/Cola');

console.log('╔════════════════════════════════════════════════════════════════════════╗');
console.log('║  PRUEBAS Cola (FIFO) - 5 turnos en sala de espera                     ║');
console.log('╚════════════════════════════════════════════════════════════════════════╝\n');

const cola = new Cola();

// 5 turnos que llegan en orden
const turnos = [
  { mascota: 'Lola', tutor: 'Ana', horaLlegada: '09:00', motivo: 'Vacunación anual' },
  { mascota: 'Toby', tutor: 'Carlos', horaLlegada: '09:15', motivo: 'Control de peso' },
  { mascota: 'Mía', tutor: 'Elena', horaLlegada: '09:30', motivo: 'Esterilización' },
  { mascota: 'Rocky', tutor: 'Pedro', horaLlegada: '09:45', motivo: 'Consulta por cojera' },
  { mascota: 'Nina', tutor: 'Laura', horaLlegada: '10:00', motivo: 'Radiografía' }
];

console.log('--- Encolando 5 turnos ---');
for (const turno of turnos) {
  cola.encolar(turno);
  console.log(`Encolado: ${turno.mascota} (${turno.horaLlegada}) - ${turno.motivo}`);
  console.log(`  Frente: ${cola.verFrente().mascota} | Final: ${cola.final.dato.mascota} | Tamaño: ${cola.obtenerTamanio()}`);
}

console.log('\n--- Ver frente sin desencolar ---');
console.log(`Próximo en ser atendido: ${cola.verFrente().mascota} (${cola.verFrente().motivo})`);
console.log(`Tamaño sin cambios: ${cola.obtenerTamanio()}`);

console.log('\n--- Desencolando (atendiendo) en orden FIFO ---');
const ordenAtencion = [];
while (!cola.estaVacia()) {
  const atendido = cola.desencolar();
  ordenAtencion.push(atendido.mascota);
  console.log(`Atendido: ${atendido.mascota} (${atendido.horaLlegada}) - ${atendido.motivo}`);
  console.log(`  Nuevo frente: ${cola.verFrente() ? cola.verFrente().mascota : 'null'} | Tamaño: ${cola.obtenerTamanio()}`);
}

console.log('\n--- Verificación de orden FIFO ---');
console.log('Orden de llegada:  ', turnos.map(t => t.mascota).join(' → '));
console.log('Orden de atención: ', ordenAtencion.join(' → '));

const ordenCorrecto = ordenAtencion.every((m, i) => m === turnos[i].mascota);
console.log(`\n✅ Orden FIFO correcto: ${ordenCorrecto ? 'SÍ' : 'NO'}`);

console.log('\n--- Casos borde ---');

// Caso 1: Desencolar cola vacía
const colaVacia = new Cola();
const resultado = colaVacia.desencolar();
console.log(`\n1. Desencolar cola vacía: ${resultado === null ? 'null ✓' : 'ERROR'}`);
console.log(`   Frente: ${colaVacia.frente} | Final: ${colaVacia.final} | Tamaño: ${colaVacia.obtenerTamanio()}`);

// Caso 2: Encolar y desencolar hasta vaciar
const colaCiclo = new Cola();
colaCiclo.encolar({ mascota: 'Test' });
colaCiclo.desencolar();
console.log(`\n2. Encolar 1, desencolar 1 → vacía:`);
console.log(`   Frente: ${colaCiclo.frente} | Final: ${colaCiclo.final} | Tamaño: ${colaCiclo.obtenerTamanio()}`);
console.log(`   Estado válido: ${colaCiclo.frente === null && colaCiclo.final === null && colaCiclo.obtenerTamanio() === 0 ? '✓' : 'ERROR'}`);

// Caso 3: Varios ciclos encolar/desencolar
const colaMulti = new Cola();
colaMulti.encolar({ mascota: 'A' });
colaMulti.encolar({ mascota: 'B' });
colaMulti.desencolar(); // A
colaMulti.encolar({ mascota: 'C' });
colaMulti.desencolar(); // B
colaMulti.desencolar(); // C
console.log(`\n3. Ciclo: encolar A,B → desencolar A → encolar C → desencolar B,C:`);
console.log(`   Frente: ${colaMulti.frente} | Final: ${colaMulti.final} | Tamaño: ${colaMulti.obtenerTamanio()}`);
console.log(`   Estado válido: ${colaMulti.frente === null && colaMulti.final === null && colaMulti.obtenerTamanio() === 0 ? '✓' : 'ERROR'}`);

console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('TODAS LAS PRUEBAS DE COLA COMPLETADAS');
console.log('════════════════════════════════════════════════════════════════════════');