const Cola = require('../src/Cola');

const N = 100000;

function medirColaNodos(n) {
  const cola = new Cola();
  
  console.time(`ColaNodos - encolar ${n}`);
  for (let i = 0; i < n; i++) {
    cola.encolar({ id: i, mascota: `Mascota${i}` });
  }
  console.timeEnd(`ColaNodos - encolar ${n}`);
  
  console.time(`ColaNodos - desencolar ${n}`);
  for (let i = 0; i < n; i++) {
    cola.desencolar();
  }
  console.timeEnd(`ColaNodos - desencolar ${n}`);
}

function medirArray(n) {
  const arr = [];
  
  console.time(`Array - push ${n}`);
  for (let i = 0; i < n; i++) {
    arr.push({ id: i, mascota: `Mascota${i}` });
  }
  console.timeEnd(`Array - push ${n}`);
  
  console.time(`Array - shift ${n}`);
  for (let i = 0; i < n; i++) {
    arr.shift();
  }
  console.timeEnd(`Array - shift ${n}`);
}

console.log(`════════════════════════════════════════════════════════════════════════`);
console.log(`COMPARATIVA DE RENDIMIENTO: ${N.toLocaleString()} operaciones`);
console.log(`════════════════════════════════════════════════════════════════════════\n`);

console.log('--- Cola con nodos (frente/final) ---');
medirColaNodos(N);

console.log('\n--- Array con push/shift ---');
medirArray(N);

console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('ANÁLISIS:');
console.log('- ColaNodos: encolar y desencolar son O(1) → tiempo lineal');
console.log('- Array.push: O(1) amortizado → muy rápido');
console.log('- Array.shift: O(n) cada vez → tiempo cuadrático (muy lento para N grande)');
console.log('════════════════════════════════════════════════════════════════════════');