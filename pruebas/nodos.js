const Nodo = require('../src/Nodo');

const atencion1 = {
  fecha: '02/02',
  motivo: 'vacunación',
  veterinario: 'Dra. Ríos',
  costo: 85000
};

const atencion2 = {
  fecha: '15/03',
  motivo: 'control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000
};

const atencion3 = {
  fecha: '20/05',
  motivo: 'limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000
};

const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

console.log('--- Historial de atenciones de Lola ---');
let actual = cabeza;
while (actual !== null) {
  const a = actual.dato;
  console.log(`${a.fecha} - ${a.motivo} - ${a.veterinario} - $${a.costo.toLocaleString()}`);
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`\nCosto total del historial: $${total.toLocaleString()}`);