const ListaEnlazada = require('../src/ListaEnlazada');

const atencion1 = { fecha: '02/02', motivo: 'vacunación', veterinario: 'Dra. Ríos', costo: 85000 };
const atencion2 = { fecha: '15/03', motivo: 'control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const atencion3 = { fecha: '20/05', motivo: 'limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };
const atencion0 = { fecha: '01/01', motivo: 'chequeo inicial', veterinario: 'Dr. López', costo: 30000 };
const atencionExtra = { fecha: '10/04', motivo: 'desparasitación', veterinario: 'Dra. Torres', costo: 25000 };

function verificar(lista, descripcion, cabezaEsperada, colaEsperada, tamanioEsperado) {
  console.log(`\n--- ${descripcion} ---`);
  const okTamanio = lista.obtenerTamanio() === tamanioEsperado;
  const okCabeza = (!cabezaEsperada && !lista.cabeza) || (lista.cabeza?.dato?.motivo === cabezaEsperada);
  const okCola = (!colaEsperada && !lista.cola) || (lista.cola?.dato?.motivo === colaEsperada);
  console.log(`tamanio: ${lista.obtenerTamanio()} (esperado: ${tamanioEsperado}) ${okTamanio ? '✓' : '✗'}`);
  console.log(`cabeza: ${lista.cabeza ? lista.cabeza.dato.motivo : 'null'} (esperado: ${cabezaEsperada || 'null'}) ${okCabeza ? '✓' : '✗'}`);
  console.log(`cola: ${lista.cola ? lista.cola.dato.motivo : 'null'} (esperado: ${colaEsperada || 'null'}) ${okCola ? '✓' : '✗'}`);
  console.log(`aArreglo():`, lista.aArreglo().map(a => a.motivo));
  return okTamanio && okCabeza && okCola;
}

let todasPasaron = true;

function probar(desc, fn) {
  const paso = fn();
  if (!paso) todasPasaron = false;
  return paso;
}

console.log('╔═══════════════════════════════════════════════════════════════════╗');
console.log('║  PRUEBAS: buscar, insertarDespuesDe, eliminar                   ║');
console.log('╚═══════════════════════════════════════════════════════════════════╝');

/* ============================================================
   PRUEBAS DE buscar()
   ============================================================ */
console.log('\n=== PRUEBAS DE buscar() ===');

const listaBuscar = new ListaEnlazada();
listaBuscar.agregarAlFinal(atencion1);
listaBuscar.agregarAlFinal(atencion2);
listaBuscar.agregarAlFinal(atencion3);

probar('buscar vacunación (existe)', () => {
  const resultado = listaBuscar.buscar(a => a.motivo === 'vacunación');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: vacunación)`);
  return resultado && resultado.motivo === 'vacunación';
});

probar('buscar desparasitación (no existe)', () => {
  const resultado = listaBuscar.buscar(a => a.motivo === 'desparasitación');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: null)`);
  return resultado === null;
});

probar('buscar en lista vacía', () => {
  const listaVacia = new ListaEnlazada();
  const resultado = listaVacia.buscar(a => a.motivo === 'vacunación');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: null)`);
  return resultado === null;
});

/* ============================================================
   PRUEBAS DE insertarDespuesDe()
   ============================================================ */
console.log('\n=== PRUEBAS DE insertarDespuesDe() ===');

// 1. Insertar después de la cola (equivale a agregarAlFinal)
probar('Insertar después de la cola', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  lista.agregarAlFinal(atencion2);
  const ok = lista.insertarDespuesDe(a => a.motivo === 'control de peso', atencionExtra);
  console.log(`Retorno: ${ok} (esperado: true)`);
  return verificar(lista, 'Después de insertar tras cola', 'vacunación', 'desparasitación', 3);
});

// 2. Insertar después de un nodo intermedio
probar('Insertar después de nodo intermedio', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  lista.agregarAlFinal(atencion2);
  lista.agregarAlFinal(atencion3);
  const ok = lista.insertarDespuesDe(a => a.motivo === 'vacunación', atencionExtra);
  console.log(`Retorno: ${ok} (esperado: true)`);
  return verificar(lista, 'Después de insertar tras vacunación', 'vacunación', 'limpieza dental', 4) &&
         lista.aArreglo()[1].motivo === 'desparasitación';
});

// 3. Insertar después de nodo que no existe
probar('Insertar después de nodo inexistente', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  lista.agregarAlFinal(atencion2);
  const ok = lista.insertarDespuesDe(a => a.motivo === 'inexistente', atencionExtra);
  console.log(`Retorno: ${ok} (esperado: false)`);
  return !ok && verificar(lista, 'Lista sin cambios', 'vacunación', 'control de peso', 2);
});

// 4. Insertar en lista vacía
probar('Insertar en lista vacía', () => {
  const lista = new ListaEnlazada();
  const ok = lista.insertarDespuesDe(a => a.motivo === 'vacunación', atencion1);
  console.log(`Retorno: ${ok} (esperado: false)`);
  return !ok && lista.estaVacia();
});

/* ============================================================
   PRUEBAS DE eliminar() - 6 casos borde
   ============================================================ */
console.log('\n=== PRUEBAS DE eliminar() - 6 CASOS BORDE ===');

// Caso 1: Eliminar en lista vacía
probar('Caso 1: Eliminar en lista vacía', () => {
  const lista = new ListaEnlazada();
  const resultado = lista.eliminar(a => a.motivo === 'vacunación');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: null)`);
  return resultado === null && verificar(lista, 'Lista vacía sin cambios', null, null, 0);
});

// Caso 2: Eliminar el único nodo
probar('Caso 2: Eliminar el único nodo', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  const resultado = lista.eliminar(a => a.motivo === 'vacunación');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: vacunación)`);
  return resultado?.motivo === 'vacunación' && verificar(lista, 'Lista queda vacía', null, null, 0);
});

// Caso 3: Eliminar la cabeza (lista con varios nodos)
probar('Caso 3: Eliminar la cabeza', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  lista.agregarAlFinal(atencion2);
  lista.agregarAlFinal(atencion3);
  const resultado = lista.eliminar(a => a.motivo === 'vacunación');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: vacunación)`);
  return resultado?.motivo === 'vacunación' && 
         verificar(lista, 'Nueva cabeza = control de peso', 'control de peso', 'limpieza dental', 2);
});

// Caso 4: Eliminar la cola
probar('Caso 4: Eliminar la cola', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  lista.agregarAlFinal(atencion2);
  lista.agregarAlFinal(atencion3);
  const resultado = lista.eliminar(a => a.motivo === 'limpieza dental');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: limpieza dental)`);
  // Verificar que la nueva cola tiene siguiente = null
  const colaSiguienteNull = lista.cola?.siguiente === null;
  console.log(`Nueva cola.siguiente === null: ${colaSiguienteNull} (esperado: true)`);
  return resultado?.motivo === 'limpieza dental' && 
         verificar(lista, 'Nueva cola = control de peso', 'vacunación', 'control de peso', 2) &&
         colaSiguienteNull;
});

// Caso 5: Eliminar nodo intermedio
probar('Caso 5: Eliminar nodo intermedio', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  lista.agregarAlFinal(atencion2);
  lista.agregarAlFinal(atencion3);
  const resultado = lista.eliminar(a => a.motivo === 'control de peso');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: control de peso)`);
  return resultado?.motivo === 'control de peso' && 
         verificar(lista, 'Salta control de peso', 'vacunación', 'limpieza dental', 2) &&
         lista.aArreglo().map(a => a.motivo).join(' → ') === 'vacunación → limpieza dental';
});

// Caso 6: Eliminar dato que no existe
probar('Caso 6: Eliminar dato inexistente', () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal(atencion1);
  lista.agregarAlFinal(atencion2);
  lista.agregarAlFinal(atencion3);
  const resultado = lista.eliminar(a => a.motivo === 'inexistente');
  console.log(`Resultado: ${resultado ? resultado.motivo : 'null'} (esperado: null)`);
  return resultado === null && 
         verificar(lista, 'Lista sin cambios', 'vacunación', 'limpieza dental', 3);
});

/* ============================================================
   PRUEBA INTEGRADA: Escenario real de Patitas
   ============================================================ */
console.log('\n=== ESCENARIO REAL: Correcciones en historial de Lola ===');

const historial = new ListaEnlazada();
// Historial original con error: duplicado y faltante
historial.agregarAlFinal({ fecha: '01/01', motivo: 'chequeo inicial', veterinario: 'Dr. López', costo: 30000 });
historial.agregarAlFinal({ fecha: '02/02', motivo: 'vacunación', veterinario: 'Dra. Ríos', costo: 85000 });
historial.agregarAlFinal({ fecha: '02/02', motivo: 'vacunación', veterinario: 'Dra. Ríos', costo: 85000 }); // DUPLICADO
historial.agregarAlFinal({ fecha: '20/05', motivo: 'limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });
// Falta: control de peso 15/03 entre vacunación y limpieza

console.log('Original:', historial.aArreglo().map(a => a.motivo).join(' → '));

// 1. Eliminar duplicado (el segundo vacunación - eliminamos el PRIMERO que coincida, que es el duplicado ya que están seguidos)
const eliminado = historial.eliminar(a => a.motivo === 'vacunación' && a.fecha === '02/02');
console.log('Eliminado duplicado:', eliminado ? eliminado.motivo : 'null');

// 2. Insertar control de peso después de vacunación (02/02)
historial.insertarDespuesDe(a => a.motivo === 'vacunación' && a.fecha === '02/02', 
  { fecha: '15/03', motivo: 'control de peso', veterinario: 'Dr. Gómez', costo: 40000 });

// 3. Buscar última vacunación
const ultimaVacunacion = historial.buscar(a => a.motivo === 'vacunación');
console.log('Última vacunación:', ultimaVacunacion ? `${ultimaVacunacion.fecha} - $${ultimaVacunacion.costo.toLocaleString()}` : 'null');

console.log('Corregido:', historial.aArreglo().map(a => `${a.fecha} ${a.motivo}`).join(' → '));
console.log('Tamaño:', historial.obtenerTamanio(), '(esperado: 4)');

const ordenCorrecto = 
  historial.aArreglo()[0].motivo === 'chequeo inicial' &&
  historial.aArreglo()[1].motivo === 'vacunación' &&
  historial.aArreglo()[2].motivo === 'control de peso' &&
  historial.aArreglo()[3].motivo === 'limpieza dental';

console.log(`Orden correcto: ${ordenCorrecto ? '✓' : '✗'}`);

/* ============================================================
   RESUMEN FINAL
   ============================================================ */
console.log('\n══════════════════════════════════════════════════════════════');
console.log(todasPasaron ? '✅ TODAS LAS PRUEBAS PASARON' : '❌ ALGUNAS PRUEBAS FALLARON');
console.log('══════════════════════════════════════════════════════════════');