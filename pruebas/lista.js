const ListaEnlazada = require('../src/ListaEnlazada');

const atencion1 = { fecha: '02/02', motivo: 'vacunación', veterinario: 'Dra. Ríos', costo: 85000 };
const atencion2 = { fecha: '15/03', motivo: 'control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const atencion3 = { fecha: '20/05', motivo: 'limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };
const atencion0 = { fecha: '01/01', motivo: 'chequeo inicial', veterinario: 'Dr. López', costo: 30000 };

function verificar(lista, descripcion, cabezaEsperada, colaEsperada, tamanioEsperado) {
  console.log(`\n--- ${descripcion} ---`);
  console.log(`tamanio: ${lista.obtenerTamanio()} (esperado: ${tamanioEsperado}) ${lista.obtenerTamanio() === tamanioEsperado ? '✓' : '✗'}`);
  console.log(`cabeza: ${lista.cabeza ? lista.cabeza.dato.motivo : 'null'} (esperado: ${cabezaEsperada}) ${lista.cabeza?.dato?.motivo === cabezaEsperada ? '✓' : '✗'}`);
  console.log(`cola: ${lista.cola ? lista.cola.dato.motivo : 'null'} (esperado: ${colaEsperada}) ${lista.cola?.dato?.motivo === colaEsperada ? '✓' : '✗'}`);
  console.log(`aArreglo():`, lista.aArreglo().map(a => a.motivo));
}

console.log('╔══════════════════════════════════════════════════════════════╗');
console.log('║  PRUEBAS ListaEnlazada - 6 casos de inserción                ║');
console.log('╚══════════════════════════════════════════════════════════════╝');

/* ============================================================
   CASOS: agregarAlFinal
   ============================================================ */

// 1. agregarAlFinal en lista vacía
const lista1 = new ListaEnlazada();
lista1.agregarAlFinal(atencion1);
verificar(lista1, 'agregarAlFinal en lista vacía', 'vacunación', 'vacunación', 1);

// 2. agregarAlFinal en lista con 1 nodo
const lista2 = new ListaEnlazada();
lista2.agregarAlFinal(atencion1);
lista2.agregarAlFinal(atencion2);
verificar(lista2, 'agregarAlFinal en lista con 1 nodo', 'vacunación', 'control de peso', 2);

// 3. agregarAlFinal en lista con varios nodos
const lista3 = new ListaEnlazada();
lista3.agregarAlFinal(atencion1);
lista3.agregarAlFinal(atencion2);
lista3.agregarAlFinal(atencion3);
verificar(lista3, 'agregarAlFinal en lista con varios nodos', 'vacunación', 'limpieza dental', 3);

/* ============================================================
   CASOS: agregarAlInicio
   ============================================================ */

// 4. agregarAlInicio en lista vacía
const lista4 = new ListaEnlazada();
lista4.agregarAlInicio(atencion1);
verificar(lista4, 'agregarAlInicio en lista vacía', 'vacunación', 'vacunación', 1);

// 5. agregarAlInicio en lista con 1 nodo
const lista5 = new ListaEnlazada();
lista5.agregarAlFinal(atencion1);  // primero uno al final
lista5.agregarAlInicio(atencion0); // luego al inicio
verificar(lista5, 'agregarAlInicio en lista con 1 nodo', 'chequeo inicial', 'vacunación', 2);

// 6. agregarAlInicio en lista con varios nodos
const lista6 = new ListaEnlazada();
lista6.agregarAlFinal(atencion1);
lista6.agregarAlFinal(atencion2);
lista6.agregarAlFinal(atencion3);
lista6.agregarAlInicio(atencion0);
verificar(lista6, 'agregarAlInicio en lista con varios nodos', 'chequeo inicial', 'limpieza dental', 4);

/* ============================================================
   VERIFICACIÓN ADICIONAL: Orden correcto en aArreglo()
   ============================================================ */
console.log('\n--- Verificación de orden en aArreglo() ---');

const listaOrden = new ListaEnlazada();
listaOrden.agregarAlFinal(atencion1);   // 02/02
listaOrden.agregarAlFinal(atencion2);   // 15/03
listaOrden.agregarAlInicio(atencion0);  // 01/01 (al inicio)
listaOrden.agregarAlFinal(atencion3);   // 20/05 (al final)

console.log('Orden esperado: chequeo inicial → vacunación → control de peso → limpieza dental');
console.log('Orden real:   ', listaOrden.aArreglo().map(a => a.motivo).join(' → '));

const ordenCorrecto = 
  listaOrden.aArreglo()[0].motivo === 'chequeo inicial' &&
  listaOrden.aArreglo()[1].motivo === 'vacunación' &&
  listaOrden.aArreglo()[2].motivo === 'control de peso' &&
  listaOrden.aArreglo()[3].motivo === 'limpieza dental';

console.log(`\nOrden correcto: ${ordenCorrecto ? '✓' : '✗'}`);

/* ============================================================
   PRUEBA DE recorrer(callback)
   ============================================================ */
console.log('\n--- Prueba de recorrer(callback) ---');
let suma = 0;
listaOrden.recorrer(atencion => {
  suma += atencion.costo;
});
console.log(`Suma de costos via recorrer: $${suma.toLocaleString()} (esperado: $305.000) ${suma === 305000 ? '✓' : '✗'}`);

/* ============================================================
   PRUEBA DE estaVacia()
   ============================================================ */
console.log('\n--- Prueba de estaVacia() ---');
const listaVacia = new ListaEnlazada();
console.log(`Lista vacía: ${listaVacia.estaVacia()} (esperado: true) ${listaVacia.estaVacia() === true ? '✓' : '✗'}`);
listaVacia.agregarAlFinal(atencion1);
console.log(`Lista con 1 elemento: ${listaVacia.estaVacia()} (esperado: false) ${listaVacia.estaVacia() === false ? '✓' : '✗'}`);

console.log('\n══════════════════════════════════════════════════════════════');
console.log('TODAS LAS PRUEBAS COMPLETADAS');
console.log('══════════════════════════════════════════════════════════════');