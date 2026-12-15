# Patitas - Historial Veterinario

Proyecto educativo que implementa una **lista enlazada simple** en JavaScript para gestionar el historial de atenciones veterinarias de **Lola**, una gata de 4 años.

## Estructura del proyecto

```
.
├── src/
│   └── Nodo.js          # Clase Nodo para la lista enlazada
├── pruebas/
│   └── nodos.js         # Prueba: crea 3 nodos, los enlaza, recorre y suma costos
├── bitacora.md          # Diagrama y análisis de enlace roto
└── README.md            # Este archivo
```

## Ejecución

```bash
node pruebas/nodos.js
```

### Salida esperada

```
--- Historial de atenciones de Lola ---
02/02 - vacunación - Dra. Ríos - $85.000
15/03 - control de peso - Dr. Gómez - $40.000
20/05 - limpieza dental - Dra. Ríos - $150.000

Costo total del historial: $275.000
```

## Conceptos demostrados

- **Clases en JavaScript** (`class`, `constructor`, `this`)
- **Módulos** (`module.exports`, `require`)
- **Referencias entre objetos** (lista enlazada)
- **Recorrido iterativo** con `while (actual !== null)`
- **Sin índices ni arreglos**: navegación pura por punteros/referencias

## Bitácora

Ver [`bitacora.md`](bitacora.md) para el diagrama de nodos y el análisis de qué sucede cuando se rompe un enlace intencionalmente.