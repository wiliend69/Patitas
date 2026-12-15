const Editor = require('../src/Editor');

console.log('╔════════════════════════════════════════════════════════════════════════╗');
console.log('║  PRUEBAS Editor - Deshacer / Rehacer con dos pilas                     ║');
console.log('╚════════════════════════════════════════════════════════════════════════╝\n');

const editor = new Editor();

// Atenciones de prueba
const atencionA = { fecha: '10/01', motivo: 'Vacunación', veterinario: 'Dr. X', costo: 50000 };
const atencionB = { fecha: '10/02', motivo: 'Control', veterinario: 'Dr. Y', costo: 30000 };
const atencionC = { fecha: '10/03', motivo: 'Limpieza', veterinario: 'Dr. Z', costo: 80000 };

function mostrarEstado(paso, descripcion) {
  console.log(`\n--- ${paso}: ${descripcion} ---`);
  const estado = editor.estadoPilas();
  console.log(`Pila deshacer (${editor.pilaDeshacer.obtenerTamanio()}):`, estado.deshacer.length > 0 ? estado.deshacer.join(' → ') : '(vacía)');
  console.log(`Pila rehacer  (${editor.pilaRehacer.obtenerTamanio()}):`, estado.rehacer.length > 0 ? estado.rehacer.join(' → ') : '(vacía)');
  
  // Mostrar historial actual
  const mascotas = editor.obtenerMascotas();
  for (const m of mascotas) {
    const h = editor.obtenerHistorial(m);
    if (h && !h.estaVacia()) {
      console.log(`  ${m}:`, h.aArreglo().map(a => a.motivo).join(' → '));
    } else {
      console.log(`  ${m}: (vacío)`);
    }
  }
}

// ============================================================
// SECUENCIA DE PRUEBA
// ============================================================

// Paso 1: Agregar A
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 1: editor.agregar("Mascota", atencionA)');
console.log('════════════════════════════════════════════════════════════════════════');
editor.agregar('Mascota', atencionA);
mostrarEstado('1', 'agregar A');

// Paso 2: Agregar B
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 2: editor.agregar("Mascota", atencionB)');
console.log('════════════════════════════════════════════════════════════════════════');
editor.agregar('Mascota', atencionB);
mostrarEstado('2', 'agregar B');

// Paso 3: Eliminar A
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 3: editor.eliminar("Mascota", a => a.motivo === "Vacunación")');
console.log('════════════════════════════════════════════════════════════════════════');
editor.eliminar('Mascota', a => a.motivo === 'Vacunación');
mostrarEstado('3', 'eliminar A');

// Paso 4: Deshacer (revierte eliminar A → vuelve a agregar A)
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 4: editor.deshacer()');
console.log('════════════════════════════════════════════════════════════════════════');
const r4 = editor.deshacer();
console.log(`Resultado: ${r4.exito ? 'Éxito' : 'Falló'} - ${r4.mensaje || r4.accion.tipo}`);
mostrarEstado('4', 'deshacer (revierte eliminar A)');

// Paso 5: Deshacer (revierte agregar B → elimina B)
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 5: editor.deshacer()');
console.log('════════════════════════════════════════════════════════════════════════');
const r5 = editor.deshacer();
console.log(`Resultado: ${r5.exito ? 'Éxito' : 'Falló'} - ${r5.mensaje || r5.accion.tipo}`);
mostrarEstado('5', 'deshacer (revierte agregar B)');

// Paso 6: Rehacer (vuelve a aplicar agregar B)
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 6: editor.rehacer()');
console.log('════════════════════════════════════════════════════════════════════════');
const r6 = editor.rehacer();
console.log(`Resultado: ${r6.exito ? 'Éxito' : 'Falló'} - ${r6.mensaje || r6.accion.tipo}`);
mostrarEstado('6', 'rehacer (vuelve a agregar B)');

// Paso 7: Agregar C (acción nueva → vacía pila de rehacer)
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 7: editor.agregar("Mascota", atencionC)');
console.log('════════════════════════════════════════════════════════════════════════');
editor.agregar('Mascota', atencionC);
mostrarEstado('7', 'agregar C (vacía pila rehacer)');

// Paso 8: Rehacer (no debe hacer nada porque pila rehacer vacía)
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('PASO 8: editor.rehacer()');
console.log('════════════════════════════════════════════════════════════════════════');
const r8 = editor.rehacer();
console.log(`Resultado: ${r8.exito ? 'Éxito' : 'Falló'} - ${r8.mensaje || 'N/A'}`);
mostrarEstado('8', 'rehacer (pila vacía, no hace nada)');

// ============================================================
// VERIFICACIONES FINALES
// ============================================================
console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('VERIFICACIONES FINALES');
console.log('════════════════════════════════════════════════════════════════════════\n');

const historial = editor.obtenerHistorial('Mascota');
const atenciones = historial ? historial.aArreglo() : [];

console.log('Historial final:', atenciones.map(a => a.motivo).join(' → '));
console.log('Esperado: Vacunación → Control → Limpieza (A, B, C)');

const correcto = atenciones.length === 3 &&
  atenciones[0].motivo === 'Vacunación' &&
  atenciones[1].motivo === 'Control' &&
  atenciones[2].motivo === 'Limpieza';

console.log(`\n✅ Historial correcto: ${correcto ? 'SÍ' : 'NO'}`);

console.log('\n--- Casos borde: deshacer/rehacer en pilas vacías ---');
const editor2 = new Editor();
console.log('Deshacer en pila vacía:', editor2.deshacer());
console.log('Rehacer en pila vacía:', editor2.rehacer());

console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('TODAS LAS PRUEBAS DE DESHACER/REHACER COMPLETADAS');
console.log('════════════════════════════════════════════════════════════════════════');