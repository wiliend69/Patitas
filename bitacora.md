# Bitácora - Historial Veterinario de Lola

## Diagrama de la lista enlazada

```
cabeza
  │
  ▼
┌─────────────────────────────────────┐
│ Nodo 1                              │
│ dato: { fecha: '02/02',             │
│         motivo: 'vacunación',       │
│         veterinario: 'Dra. Ríos',   │
│         costo: 85000 }              │
│ siguiente ──────────────────────────┼──┐
└─────────────────────────────────────┘  │
                                         │
                                         ▼
                          ┌─────────────────────────────────────┐
                          │ Nodo 2                              │
                          │ dato: { fecha: '15/03',             │
                          │         motivo: 'control de peso',  │
                          │         veterinario: 'Dr. Gómez',   │
                          │         costo: 40000 }              │
                          │ siguiente ──────────────────────────┼──┐
                          └─────────────────────────────────────┘  │
                                                                   │
                                                                   ▼
                                                ┌─────────────────────────────────────┐
                                                │ Nodo 3                              │
                                                │ dato: { fecha: '20/05',             │
                                                │         motivo: 'limpieza dental',  │
                                                │         veterinario: 'Dra. Ríos',   │
                                                │         costo: 150000 }             │
                                                │ siguiente ──────────────────────────┼──► null
                                                └─────────────────────────────────────┘
```

---

## Experimento: Enlace perdido

### Código que rompe el enlace:

```javascript
// Después de crear los nodos y enlazarlos...
nodo1.siguiente = null;  // "Pierde" el enlace al segundo nodo
```

### Qué ocurre con el recorrido:

```javascript
let actual = cabeza;
while (actual !== null) {
  console.log(actual.dato);
  actual = actual.siguiente;  // En el primer nodo, actual.siguiente es null
}
```

**Resultado:** Solo se imprime la primera atención (vacunación del 02/02). El ciclo termina inmediatamente después porque `actual` se vuelve `null` al intentar avanzar al segundo nodo.

### Por qué ocurre esto:

En una lista enlazada simple, cada nodo solo tiene referencia al **siguiente** nodo. Al asignar `null` a `nodo1.siguiente`, se rompe la cadena de referencias. El primer nodo ya no "sabe" dónde está el segundo, y como no hay índices ni arreglos de respaldo, **no hay forma de recuperar** los nodos 2 y 3 desde `cabeza`. Se produce una **pérdida de acceso** al resto de la lista (fuga de memoria lógica).

Esto demuestra la fragilidad de las listas enlazadas: **un solo enlace roto inutiliza todo lo que está después de él**.

---

## Diagramas: Cambios de referencias al insertar

### 1. Agregar al final (`agregarAlFinal`)

#### Lista vacía → 1 nodo
```
ANTES: cabeza = null, cola = null, tamanio = 0

DESPUÉS:
cabeza ──────┐
             ▼
        ┌───────────┐
        │ Nodo A    │
        │ siguiente │────► null
        └───────────┘
             ▲
cola ────────┘
tamanio = 1
```
**Cambios:** `cabeza` y `cola` apuntan al nuevo nodo. `tamanio` = 1.

---

#### Lista con 1 nodo → 2 nodos
```
ANTES:
cabeza ──────┐
             ▼
        ┌───────────┐
        │ Nodo A    │
        │ siguiente │────► null
        └───────────┘
             ▲
cola ────────┘

DESPUÉS:
cabeza ──────┐
             ▼
        ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │
        │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘
                            ▲
cola ───────────────────────┘
tamanio = 2
```
**Cambios:** `cola.siguiente` = nuevo nodo, `cola` = nuevo nodo. `cabeza` no cambia. `tamanio`++.

---

#### Lista con varios nodos → N+1 nodos
```
ANTES:
cabeza ──────┐                          cola ────────┐
             ▼                                          ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo 1    │────►│ Nodo 2    │────►│ Nodo N    │
        │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘

DESPUÉS:
cabeza ──────┐                                                  cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo 1    │────►│ Nodo 2    │────►│ Nodo N    │────►│ Nodo N+1  │
        │ siguiente │     │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘     └───────────┘
```
**Cambios:** `cola.siguiente` = nuevo nodo, `cola` = nuevo nodo. `cabeza` no cambia. `tamanio`++.
**Complejidad:** O(1) - no recorre la lista.

---

### 2. Agregar al inicio (`agregarAlInicio`)

#### Lista vacía → 1 nodo
```
ANTES: cabeza = null, cola = null, tamanio = 0

DESPUÉS:
cabeza ──────┐
             ▼
        ┌───────────┐
        │ Nodo A    │
        │ siguiente │────► null
        └───────────┘
             ▲
cola ────────┘
tamanio = 1
```
**Cambios:** Igual que `agregarAlFinal` en lista vacía. `cabeza` y `cola` apuntan al nuevo nodo.

---

#### Lista con 1 nodo → 2 nodos
```
ANTES:
cabeza ──────┐
             ▼
        ┌───────────┐
        │ Nodo A    │
        │ siguiente │────► null
        └───────────┘
             ▲
cola ────────┘

DESPUÉS:
cabeza ──────┐     ┌───────────┐
             ▼     ▼
        ┌───────────┐     ┌───────────┐
        │ Nodo B    │────►│ Nodo A    │
        │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘
             ▲                 ▲
        (nueva cabeza)      cola (no cambia)
tamanio = 2
```
**Cambios:** `nuevoNodo.siguiente` = `cabeza` anterior, `cabeza` = nuevo nodo. `cola` no cambia. `tamanio`++.

---

#### Lista con varios nodos → N+1 nodos
```
ANTES:
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo 1    │────►│ Nodo 2    │────►│ Nodo N    │
        │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘

DESPUÉS:
cabeza ──────┐                                              cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo 0    │────►│ Nodo 1    │────►│ Nodo 2    │────►│ Nodo N    │
        │ siguiente │     │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘     └───────────┘
             ▲
        (nueva cabeza)
```
**Cambios:** `nuevoNodo.siguiente` = `cabeza` anterior, `cabeza` = nuevo nodo. `cola` no cambia. `tamanio`++.
**Complejidad:** O(1) - no recorre la lista.

---

## Resumen de complejidad

| Método           | Complejidad | ¿Recorre la lista? |
|------------------|-------------|--------------------|
| `agregarAlFinal` | O(1)        | No (usa `cola`)    |
| `agregarAlInicio`| O(1)        | No (usa `cabeza`)  |
| `recorrer`       | O(n)        | Sí                 |
| `aArreglo`       | O(n)        | Sí                 |
| `estaVacia`      | O(1)        | No                 |
| `obtenerTamanio` | O(1)        | No (usa `tamanio`) |
| `buscar`         | O(n)        | Sí                 |
| `insertarDespuesDe` | O(n)     | Sí (busca + O(1) insert) |
| `eliminar`       | O(n)        | Sí                 |

---

## Diagramas: Cambios de referencias al eliminar (`eliminar`)

### Caso 1: Eliminar la cabeza (primer nodo)

#### Lista con varios nodos
```
ANTES:
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘

DESPUÉS (eliminar Nodo A):
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐
        │ Nodo B    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘
```
**Cambios:** `cabeza` = `cabeza.siguiente`. El nodo A queda huérfano (sin referencias). `tamanio`--.
**Complejidad:** O(1) - acceso directo a cabeza.

---

#### Lista con 1 solo nodo
```
ANTES:
cabeza ──────┐
             ▼
        ┌───────────┐
        │ Nodo A    │
        │ siguiente │────► null
        └───────────┘
             ▲
cola ────────┘

DESPUÉS (eliminar el único nodo):
cabeza = null
cola = null
tamanio = 0
```
**Cambios:** `cabeza` = `null`, `cola` = `null`. Lista queda vacía. `tamanio` = 0.

---

### Caso 2: Eliminar un nodo intermedio

```
ANTES:
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘
                          ▲
                      (anterior)

DESPUÉS (eliminar Nodo B):
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘
```
**Cambios:** `anterior.siguiente` = `actual.siguiente` (saltamos el nodo B). El nodo B queda huérfano. `tamanio`--.
**Complejidad:** O(n) - debe recorrer desde cabeza hasta encontrar el nodo, guardando referencia al anterior.

---

### Caso 3: Eliminar la cola (último nodo)

```
ANTES:
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘
                          ▲                 ▲
                      (anterior)          (actual = cola)

DESPUÉS (eliminar Nodo C = cola):
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │
        │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘
```
**Cambios:** `anterior.siguiente` = `null`, `cola` = `anterior`. El nodo C queda huérfano. `tamanio`--.
**Complejidad:** O(n) - **en lista simplemente enlazada no hay referencia al nodo anterior**, hay que recorrer desde cabeza hasta el penúltimo nodo.

---

### ¿Por qué eliminar la cola requiere recorrer la lista?

En una **lista simplemente enlazada**, cada nodo solo tiene referencia al **siguiente** (`siguiente`), no al **anterior**. Para eliminar la cola y actualizar la referencia `cola` al nuevo último nodo, necesitamos acceder al **penúltimo nodo**. Como no tenemos puntero "atrás", la única forma es **recorrer desde la cabeza** hasta encontrar el nodo cuyo `siguiente` es la cola actual.

Esto hace que `eliminar(cola)` sea **O(n)**. En una lista **doblemente enlazada** (con puntero `anterior`), sería O(1).

---

## Diagramas: Insertar después de un nodo (`insertarDespuesDe`)

### Insertar después de la cola (equivale a agregarAlFinal)
```
ANTES:
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │
        │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘

DESPUÉS (insertar después de Nodo B = cola):
cabeza ──────┐                                                  cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘
```
**Cambios:** `cola.siguiente` = nuevo nodo, `cola` = nuevo nodo. Igual que `agregarAlFinal`.
**Complejidad:** O(n) para buscar + O(1) para insertar = O(n).

---

### Insertar después de un nodo intermedio
```
ANTES:
cabeza ──────┐                                          cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘
                          ▲
                      (encontrado)

DESPUÉS (insertar Nodo X después de Nodo B):
cabeza ──────┐                                                  cola ────────┐
             ▼                                                    ▼
        ┌───────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐
        │ Nodo A    │────►│ Nodo B    │────►│ Nodo X    │────►│ Nodo C    │
        │ siguiente │     │ siguiente │     │ siguiente │     │ siguiente │────► null
        └───────────┘     └───────────┘     └───────────┘     └───────────┘
```
**Cambios:** `nuevoNodo.siguiente` = `encontrado.siguiente`, `encontrado.siguiente` = `nuevoNodo`. `cola` no cambia (a menos que se inserte después de la cola). `tamanio`++.
**Complejidad:** O(n) para buscar + O(1) para insertar = O(n).