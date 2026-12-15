const RegistroClinico = require('./RegistroClinico');

const registro = new RegistroClinico();

// Datos de la tabla - Carga de historiales digitalizados

// Lola (gata)
registro.registrarAtencion('Lola', { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
registro.registrarAtencion('Lola', { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
registro.registrarAtencion('Lola', { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

// Toby (perro)
registro.registrarAtencion('Toby', { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 });
registro.registrarAtencion('Toby', { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 });
registro.registrarAtencion('Toby', { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });

// Mía (gata)
registro.registrarAtencion('Mía', { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 });
registro.registrarAtencion('Mía', { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 });

// ============================================================
// GENERACIÓN DEL REPORTE
// ============================================================

console.log('╔════════════════════════════════════════════════════════════════════════╗');
console.log('║                    REGISTRO CLÍNICO - HISTORIALES                       ║');
console.log('╚════════════════════════════════════════════════════════════════════════╝\n');

const mascotas = registro.obtenerMascotas();

for (const mascota of mascotas) {
  const historial = registro.obtenerHistorial(mascota);
  const atenciones = historial.aArreglo();
  
  console.log(`┌──────────────────────────────────────────────────────────────────────┐`);
  console.log(`│ 🐾 ${mascota.padEnd(64)} │`);
  console.log(`├──────────────────────────────────────────────────────────────────────┤`);
  
  // Historial en orden cronológico
  for (const a of atenciones) {
    console.log(`│ ${a.fecha} | ${a.motivo.padEnd(25)} | ${a.veterinario.padEnd(15)} | $${a.costo.toString().padStart(8)} │`);
  }
  
  // Número de atenciones
  console.log(`├──────────────────────────────────────────────────────────────────────┤`);
  console.log(`│ Número de atenciones: ${historial.obtenerTamanio().toString().padStart(3)}                                                                 │`);
  
  // Costo total
  let total = 0;
  historial.recorrer(a => total += a.costo);
  console.log(`│ Costo total: $${total.toLocaleString().padStart(10)}                                                             │`);
  
  // Última vacunación usando buscar (sin índices)
  const ultimaVacunacion = historial.buscar(a => a.motivo.includes('Vacunación'));
  const vacunacionTexto = ultimaVacunacion 
    ? `${ultimaVacunacion.fecha} - ${ultimaVacunacion.veterinario} - $${ultimaVacunacion.costo.toLocaleString()}`
    : 'sin registro';
  console.log(`│ Última vacunación: ${vacunacionTexto.padEnd(52)} │`);
  
  console.log(`└──────────────────────────────────────────────────────────────────────┘\n`);
}

// Resumen general
console.log('════════════════════════════════════════════════════════════════════════');
console.log('RESUMEN GENERAL');
console.log('════════════════════════════════════════════════════════════════════════\n');

let totalGeneral = 0;
let totalAtenciones = 0;

for (const mascota of mascotas) {
  const historial = registro.obtenerHistorial(mascota);
  let totalMascota = 0;
  historial.recorrer(a => totalMascota += a.costo);
  totalGeneral += totalMascota;
  totalAtenciones += historial.obtenerTamanio();
  console.log(`${mascota.padEnd(10)} | ${historial.obtenerTamanio()} atenciones | $${totalMascota.toLocaleString().padStart(10)}`);
}

console.log(`\n${'TOTAL'.padEnd(10)} | ${totalAtenciones} atenciones | $${totalGeneral.toLocaleString().padStart(10)}`);