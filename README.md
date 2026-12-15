# Patitas - Registro Clínico Veterinario

Proyecto educativo que implementa una **lista enlazada simple** en JavaScript para gestionar historiales veterinarios de múltiples mascotas. Evoluciona desde nodos manuales hasta un registro clínico completo con búsqueda, inserción y eliminación.

## Estructura del proyecto

```
.
├── src/
│   ├── Nodo.js              # Clase base: dato + siguiente
│   ├── ListaEnlazada.js     # Lista con cabeza, cola, tamanio + 9 métodos
│   ├── RegistroClinico.js   # Map<mascota, ListaEnlazada> - índice de historiales
│   └── reporte.js           # Genera reporte completo de todas las mascotas
├── pruebas/
│   ├── nodos.js                    # 3 nodos manuales (Lola)
│   ├── lista.js                    # 6 casos: agregarAlFinal/Inicio (cabeza/cola/tamanio)
│   └── busqueda_insercion_eliminacion.js  # 6 casos borde eliminar + buscar + insertarDespuesDe
├── bitacora.md              # Diagramas ASCII + tabla comparativa Lista vs Array
└── README.md                # Este archivo
```

## Ejecución

```bash
# Reporte completo de todas las mascotas (historial + totales + última vacunación)
node src/reporte.js

# Pruebas unitarias
node pruebas/nodos.js           # Lista manual original
node pruebas/lista.js           # Inserción O(1) cabeza/cola
node pruebas/busqueda_insercion_eliminacion.js  # Buscar/Insertar/Eliminar casos borde
```

### Salida esperada de `node src/reporte.js`

```
Lola       | 3 atenciones | $275.000
Toby       | 3 atenciones | $265.000
Mía        | 2 atenciones | $280.000

TOTAL      | 8 atenciones | $820.000
```

- **Lola**: Vacunación (02/02), Control peso (15/03), Limpieza dental (20/05) = $275.000
- **Toby**: Cojera (10/01), Radiografía (12/01), Vacunación (05/04) = $265.000
- **Mía**: Esterilización (18/02), Control posquirúrgico (25/02) = $280.000

La **última vacunación** se obtiene con `buscar(condicion)`, no con índices.

## Clases y métodos principales

### `Nodo`
- `dato` - objeto atención: `{fecha, motivo, veterinario, costo}`
- `siguiente` - referencia al siguiente nodo (inicialmente `null`)

### `ListaEnlazada`
| Método | Complejidad | Descripción |
|--------|-------------|-------------|
| `agregarAlFinal(dato)` | O(1) | Usa referencia `cola` |
| `agregarAlInicio(dato)` | O(1) | Usa referencia `cabeza` |
| `buscar(condicion)` | O(n) | Primer match o `null` |
| `insertarDespuesDe(condicion, dato)` | O(n) | Busca + inserta, actualiza `cola` si aplica |
| `eliminar(condicion)` | O(n) | Elimina 1º match, casos borde: cabeza/cola/único/vacía |
| `recorrer(callback)` | O(n) | Ejecuta función por cada dato |
| `aArreglo()` | O(n) | Devuelve datos en arreglo |
| `estaVacia()` | O(1) | `cabeza === null` |
| `obtenerTamanio()` | O(1) | Propiedad `tamanio` |

### `RegistroClinico`
- `historiales` - `Map<string, ListaEnlazada>` índice por nombre de mascota
- `registrarAtencion(mascota, atencion)` - crea historial si no existe + `agregarAlFinal`
- `obtenerHistorial(mascota)` - retorna `ListaEnlazada` o `null`
- `obtenerMascotas()` - array con nombres de todas las mascotas

## Conceptos demostrados

- **Clases en JavaScript** (`class`, `constructor`, `this`)
- **Módulos** (`module.exports`, `require`)
- **Composición de clases** (`RegistroClinico` usa `ListaEnlazada` usa `Nodo`)
- **Referencias entre objetos** (lista enlazada con cabeza y cola)
- **Recorrido iterativo** con `while (actual !== null)` + nodo anterior
- **Funciones como parámetros** (callbacks, condiciones)
- **Map como índice** de múltiples listas
- **Casos borde**: lista vacía, único nodo, cabeza, cola, intermedio, inexistente
- **Análisis de complejidad** comparado con arreglos

## Bitácora

Ver [`bitacora.md`](bitacora.md) para:
- Diagramas ASCII de inserción (inicio/fin) y eliminación (cabeza/intermedio/cola)
- Experimento de enlace perdido
- **Tabla comparativa ListaEnlazada vs Array** con 5 operaciones y complejidades
- Análisis de por qué eliminar la cola es O(n) en lista simple