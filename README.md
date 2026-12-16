# Patitas - Motor Clínico Veterinario v0.2

Proyecto educativo que implementa **estructuras de datos fundamentales** en JavaScript para gestionar una clínica veterinaria: listas enlazadas, colas, pilas, y su integración en una simulación completa con prioridades, historiales y deshacer/rehacer.

## Estructura del proyecto

```
.
├── src/
│   ├── Nodo.js              # Clase base: dato + siguiente
│   ├── ListaEnlazada.js     # Lista con cabeza, cola, tamanio + 9 métodos
│   ├── RegistroClinico.js   # Map<mascota, ListaEnlazada> - índice de historiales
│   ├── reporte.js           # Genera reporte estático de 3 mascotas
│   ├── Cola.js              # FIFO con frente/final O(1)
│   ├── Recepcion.js         # Dos colas (Urgencias/Generales) + prioridad
│   ├── simulacion.js        # SIMULACIÓN COMPLETA sábado: colas + historiales + deshacer
│   ├── Pila.js              # LIFO con nodos O(1)
│   └── Editor.js            # Wrap RegistroClinico + deshacer/rehacer (2 pilas)
├── pruebas/
│   ├── nodos.js                              # 3 nodos manuales (Lola)
│   ├── lista.js                              # 6 casos inserción O(1) cabeza/cola
│   ├── busqueda_insercion_eliminacion.js     # 6 casos borde eliminar + buscar + insertarDespuesDe
│   ├── cola.js                               # 5 turnos FIFO + casos borde
│   ├── comparativa_rendimiento.js            # 100k ops: Cola nodos vs Array shift
│   └── deshacer_rehacer.js                   # 8 pasos traza pilas deshacer/rehacer
├── bitacora.md              # Diagramas ASCII + cálculo manual + tabla estructuras
└── README.md                # Este archivo
```

## Ejecución

```bash
# === SIMULACIÓN COMPLETA (integra todo) ===
node src/simulacion.js

# === MÓDULOS INDIVIDUALES ===
node src/reporte.js                    # Reporte estático 3 mascotas
node pruebas/nodos.js                  # Lista manual original (3 nodos)
node pruebas/lista.js                  # Inserción O(1) cabeza/cola
node pruebas/busqueda_insercion_eliminacion.js  # Buscar/Insertar/Eliminar
node pruebas/cola.js                   # Cola FIFO 5 turnos
node pruebas/comparativa_rendimiento.js # Benchmark 100k ops
node pruebas/deshacer_rehacer.js       # Deshacer/Rehacer 8 pasos
```

### Salida de `node src/simulacion.js` (simulación integrada)

```
┌────┬──────────┬──────────┬──────────┬──────────┬────────┬────────┐
│ #  │ Mascota  │ Tipo     │ Llegada  │ Inicio   │ Fin    │ Espera │
├────┼──────────┼──────────┼──────────┼──────────┼────────┼────────┤
│  1 │ Toby     │ General  │ 08:00    │ 08:00    │ 08:20  │    0 min │
│  2 │ Luna     │ Urgencia │ 08:10    │ 08:20    │ 08:40  │   10 min │
│  3 │ Kira     │ Urgencia │ 08:25    │ 08:40    │ 09:00  │   15 min │
│  4 │ Max      │ General  │ 08:05    │ 09:00    │ 09:20  │   55 min │
│  5 │ Rocky    │ Urgencia │ 09:00    │ 09:20    │ 09:40  │   20 min │
│  6 │ Simón    │ General  │ 08:20    │ 09:40    │ 10:00  │   80 min │
│  7 │ Nala     │ General  │ 08:40    │ 10:00    │ 10:20  │   80 min │
└────┴──────────┴──────────┴──────────┴──────────┴────────┴────────┘

Promedios: Urgencias 15.00 min | Generales 53.75 min

Historiales tras corrección (deshacer error + registrar correcto):
- Luna: Intoxicación
- Rocky: Dificultad para respirar → Refuerzo vacunal
```

## Clases y métodos principales

### `Nodo` (base)
| Propiedad | Descripción |
|-----------|-------------|
| `dato` | Objeto atención: `{fecha, motivo, veterinario, costo}` |
| `siguiente` | Referencia al siguiente nodo (inicialmente `null`) |

### `ListaEnlazada` (historial por mascota)
| Método | Complejidad | Descripción |
|--------|-------------|-------------|
| `agregarAlFinal(dato)` | O(1) | Usa referencia `cola` |
| `agregarAlInicio(dato)` | O(1) | Usa referencia `cabeza` |
| `buscar(condicion)` | O(n) | Primer match o `null` |
| `insertarDespuesDe(condicion, dato)` | O(n) | Busca + inserta, actualiza `cola` |
| `eliminar(condicion)` | O(n) | Elimina 1º match, casos borde |
| `recorrer(callback)` | O(n) | Ejecuta función por dato |
| `aArreglo()` | O(n) | Datos en arreglo |
| `estaVacia()` | O(1) | `cabeza === null` |
| `obtenerTamanio()` | O(1) | Propiedad `tamanio` |

### `Cola` (sala de espera - FIFO)
| Método | Complejidad | Descripción |
|--------|-------------|-------------|
| `encolar(dato)` | O(1) | Actualiza `final` |
| `desencolar()` | O(1) | Actualiza `frente` |
| `verFrente()` | O(1) | Dato sin quitar |
| `estaVacia()` | O(1) | `frente === null` |
| `obtenerTamanio()` | O(1) | Propiedad `tamanio` |

### `Pila` (deshacer/rehacer - LIFO)
| Método | Complejidad | Descripción |
|--------|-------------|-------------|
| `apilar(dato)` | O(1) | Nuevo tope |
| `desapilar()` | O(1) | Quita y retorna tope |
| `verTope()` | O(1) | Dato sin quitar |
| `estaVacia()` | O(1) | `tope === null` |
| `obtenerTamanio()` | O(1) | Propiedad `tamanio` |

### `Recepcion` (gestión de turnos)
- `urgencias`, `generales` - dos instancias de `Cola`
- `registrarLlegada(turno)` - encola según tipo
- `llamarSiguiente()` - prioridad Urgencias > Generales
- `hayEsperando()` - boolean
- `obtenerProximo()` - ver siguiente sin quitar

### `RegistroClinico` (índice de historiales)
- `historiales` - `Map<mascota, ListaEnlazada>`
- `registrarAtencion(mascota, atencion)` - crea si no existe + `agregarAlFinal`
- `obtenerHistorial(mascota)` - retorna `ListaEnlazada` o `null`

### `Editor` (API transaccional)
- Envuelve `RegistroClinico` + `Pila deshacer` + `Pila rehacer`
- `agregar(mascota, atencion)` - registra + apila en deshacer + vacía rehacer
- `eliminar(mascota, condicion)` - elimina + apila en deshacer + vacía rehacer
- `deshacer()` - revierte última acción, pasa a rehacer
- `rehacer()` - vuelve a aplicar, pasa a deshacer
- **Regla:** Acción nueva vacía pila de rehacer

## Funcionalidades v0.2

1. **Historiales por mascota** - ListaEnlazada cronológica (O(1) inserción)
2. **Sala de espera con prioridad** - Dos Colas FIFO (Urgencias > Generales)
3. **Simulación por eventos** - Tiempo discreto, registra cada atención en historial
4. **Deshacer/Rehacer transaccional** - Dos Pilas LIFO, regla "nueva acción = fin de rama"
5. **Manejo seguro de casos borde** - Colas/pilas vacías, consultorio libre, sin errores

## Conceptos demostrados

- **Clases en JavaScript** (`class`, `constructor`, `this`)
- **Módulos** (`module.exports`, `require`)
- **Composición de clases** (`Editor` → `RegistroClinico` → `ListaEnlazada` → `Nodo`)
- **Estructuras fundamentales**: Lista, Cola (FIFO), Pila (LIFO), Map (índice)
- **Referencias entre objetos** (nodos, cabeza/cola, frente/final, tope)
- **Recorridos iterativos** con `while (actual !== null)` + nodo anterior
- **Funciones como parámetros** (callbacks, condiciones, predicados)
- **Patrón Command** implícito (acciones reversibles en pilas)
- **Simulación por eventos** (time-driven, próximo evento mínimo)
- **Análisis de complejidad** comparado con arrays nativos
- **Casos borde exhaustivos**: vacía, único, cabeza, cola, intermedio, inexistente

## Bitácora

Ver [`bitacora.md`](bitacora.md) para:
- Diagramas ASCII de inserción/eliminación en lista, cola, pila
- Cálculo manual paso a paso de la simulación del sábado
- Tabla comparativa ListaEnlazada vs Array (5 operaciones)
- Tabla resumen de **7 estructuras** del motor con principio, uso y complejidad
- Traza completa de 8 pasos del deshacer/rehacer
- Análisis de por qué `Array.shift()` es O(n) vs Cola nodos O(1)