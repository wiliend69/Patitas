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