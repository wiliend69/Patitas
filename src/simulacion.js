const Recepcion = require('./Recepcion');

function horaAMinutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

function minutosAHora(minutos) {
  const h = Math.floor(minutos / 60).toString().padStart(2, '0');
  const m = (minutos % 60).toString().padStart(2, '0');
  return `${h}:${m}`;
}

// Datos del sábado
const llegadas = [
  { hora: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { hora: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { hora: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { hora: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { hora: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { hora: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { hora: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' }
].map(t => ({
  ...t,
  horaLlegada: horaAMinutos(t.hora)
}));

const DURACION_ATENCION = 20;

console.log('╔════════════════════════════════════════════════════════════════════════╗');
console.log('║  SIMULACIÓN SÁBADO - Colas con prioridad (Urgencias > Generales)       ║');
console.log('╚════════════════════════════════════════════════════════════════════════╝\n');

const recepcion = new Recepcion();
let finConsultaActual = null;
let atendiendo = null;
const resultados = [];
let idxLlegada = 0;

// Tiempo inicial = primera llegada
let tiempoActual = llegadas[0].horaLlegada;

console.log(`Inicio simulación: ${minutosAHora(tiempoActual)}`);
console.log(`Duración por atención: ${DURACION_ATENCION} min\n`);

// ============================================================
// PASO INICIAL: procesar llegadas en el primer timestamp
// ============================================================
while (idxLlegada < llegadas.length && llegadas[idxLlegada].horaLlegada === tiempoActual) {
  const turno = llegadas[idxLlegada];
  recepcion.registrarLlegada(turno);
  console.log(`[${minutosAHora(tiempoActual)}] LLEGADA: ${turno.mascota} (${turno.tipo}) - ${turno.motivo}`);
  idxLlegada++;
}

// Si consultorio libre y hay esperando, iniciar primera atención
if (atendiendo === null && recepcion.hayEsperando()) {
  const siguiente = recepcion.llamarSiguiente();
  atendiendo = siguiente;
  const inicio = tiempoActual;
  const fin = inicio + DURACION_ATENCION;
  finConsultaActual = fin;
  const espera = inicio - siguiente.horaLlegada;

  resultados.push({ mascota: siguiente.mascota, tipo: siguiente.tipo, llegada: siguiente.horaLlegada, inicio, fin, espera });
  console.log(`[${minutosAHora(inicio)}] INICIO ATENCIÓN: ${siguiente.mascota} (${siguiente.tipo}) - Espera: ${espera} min - Fin: ${minutosAHora(fin)}`);
}

// ============================================================
// BUCLE PRINCIPAL: en cada timestamp → fin → inicio → llegadas
// ============================================================
while (idxLlegada < llegadas.length || recepcion.hayEsperando() || atendiendo !== null) {
  // Calcular próximo evento
  const proximosEventos = [];
  if (idxLlegada < llegadas.length) proximosEventos.push(llegadas[idxLlegada].horaLlegada);
  if (finConsultaActual !== null) proximosEventos.push(finConsultaActual);

  if (proximosEventos.length === 0) break;

  tiempoActual = Math.min(...proximosEventos);

  // 1. FIN de consulta en este minuto
  if (atendiendo !== null && finConsultaActual === tiempoActual) {
    console.log(`[${minutosAHora(tiempoActual)}] FIN ATENCIÓN: ${atendiendo.mascota} (${atendiendo.tipo})`);
    atendiendo = null;
    finConsultaActual = null;
  }

  // 2. INICIO nueva atención si consultorio libre y hay cola
  if (atendiendo === null && recepcion.hayEsperando()) {
    const siguiente = recepcion.llamarSiguiente();
    atendiendo = siguiente;
    const inicio = tiempoActual;
    const fin = inicio + DURACION_ATENCION;
    finConsultaActual = fin;
    const espera = inicio - siguiente.horaLlegada;

    resultados.push({ mascota: siguiente.mascota, tipo: siguiente.tipo, llegada: siguiente.horaLlegada, inicio, fin, espera });
    console.log(`[${minutosAHora(inicio)}] INICIO ATENCIÓN: ${siguiente.mascota} (${siguiente.tipo}) - Espera: ${espera} min - Fin: ${minutosAHora(fin)}`);
  }

  // 3. LLEGADAS en este minuto (después de liberar/iniciar)
  while (idxLlegada < llegadas.length && llegadas[idxLlegada].horaLlegada === tiempoActual) {
    const turno = llegadas[idxLlegada];
    recepcion.registrarLlegada(turno);
    console.log(`[${minutosAHora(tiempoActual)}] LLEGADA: ${turno.mascota} (${turno.tipo}) - ${turno.motivo}`);
    idxLlegada++;
  }
}

console.log('\n════════════════════════════════════════════════════════════════════════');
console.log('REPORTE FINAL - Orden de atención y tiempos de espera');
console.log('════════════════════════════════════════════════════════════════════════\n');

console.log('┌────┬──────────┬──────────┬──────────┬──────────┬────────┬────────┐');
console.log('│ #  │ Mascota  │ Tipo     │ Llegada  │ Inicio   │ Fin    │ Espera │');
console.log('├────┼──────────┼──────────┼──────────┼──────────┼────────┼────────┤');

resultados.forEach((r, i) => {
  console.log(`│ ${(i+1).toString().padStart(2)} │ ${r.mascota.padEnd(8)} │ ${r.tipo.padEnd(8)} │ ${minutosAHora(r.llegada).padEnd(8)} │ ${minutosAHora(r.inicio).padEnd(8)} │ ${minutosAHora(r.fin).padEnd(6)} │ ${r.espera.toString().padStart(4)} min │`);
});

console.log('└────┴──────────┴──────────┴──────────┴──────────┴────────┴────────┘\n');

// Promedios
const urgencias = resultados.filter(r => r.tipo === 'Urgencia');
const generales = resultados.filter(r => r.tipo === 'General');

const promedioUrgencias = urgencias.reduce((sum, r) => sum + r.espera, 0) / urgencias.length;
const promedioGenerales = generales.reduce((sum, r) => sum + r.espera, 0) / generales.length;

console.log('--- Promedios ---');
console.log(`Urgencias (${urgencias.length}): ${promedioUrgencias.toFixed(2)} min`);
console.log(`Generales (${generales.length}): ${promedioGenerales.toFixed(2)} min`);

console.log('\n--- Verificación de reglas ---');
const regla1 = resultados.every(r => r.inicio >= r.llegada);
console.log(`1. Nadie atendido antes de llegar: ${regla1 ? '✅' : '❌'}`);

let regla2 = true;
// Verificar: en el momento en que empieza una general, no debe haber urgencias que YA LLEGARON ANTES (estrictamente) y esperan
for (let i = 0; i < resultados.length; i++) {
  if (resultados[i].tipo === 'General') {
    const inicioGeneral = resultados[i].inicio;
    // ¿Hay alguna urgencia que llegó ANTES (no en el mismo minuto) y aún no fue atendida?
    const urgenciaEsperando = resultados.some(r => 
      r.tipo === 'Urgencia' && 
      r.llegada < inicioGeneral &&  // estrictamente antes
      r.inicio > inicioGeneral
    );
    if (urgenciaEsperando) { 
      console.log(`   ⚠️  En ${minutosAHora(inicioGeneral)} empieza ${resultados[i].mascota} (General) pero hay urgencia esperando`);
      regla2 = false; 
      break; 
    }
  }
}
console.log(`2. Sin generales con urgencias esperando: ${regla2 ? '✅' : '❌'}`);

let regla3 = true;
for (let i = 0; i < resultados.length - 1; i++) {
  for (let j = i + 1; j < resultados.length; j++) {
    if (resultados[i].tipo === resultados[j].tipo && resultados[i].llegada > resultados[j].llegada) {
      if (resultados[i].inicio < resultados[j].inicio) { regla3 = false; }
    }
  }
}
console.log(`3. FIFO dentro de cada tipo: ${regla3 ? '✅' : '❌'}`);

console.log('\n--- Comparación con cálculo manual ---');
const manual = [
  { mascota: 'Toby', inicio: 480, espera: 0 },
  { mascota: 'Luna', inicio: 500, espera: 10 },
  { mascota: 'Kira', inicio: 520, espera: 15 },
  { mascota: 'Max', inicio: 540, espera: 55 },
  { mascota: 'Rocky', inicio: 560, espera: 20 },
  { mascota: 'Simón', inicio: 580, espera: 80 },
  { mascota: 'Nala', inicio: 600, espera: 80 }
];

let coincide = true;
for (let i = 0; i < resultados.length; i++) {
  const r = resultados[i];
  const m = manual[i];
  if (r.mascota !== m.mascota || r.inicio !== m.inicio || r.espera !== m.espera) {
    console.log(`❌ DIFERENCIA en ${r.mascota}: prog=${minutosAHora(r.inicio)}/espera=${r.espera} vs manual=${minutosAHora(m.inicio)}/espera=${m.espera}`);
    coincide = false;
  }
}
if (coincide) {
  console.log('✅ El programa coincide EXACTAMENTE con el cálculo manual');
}