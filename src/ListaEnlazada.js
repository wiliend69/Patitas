const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultado = [];
    this.recorrer(dato => resultado.push(dato));
    return resultado;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;
        
        if (actual === this.cola) {
          this.cola = nuevoNodo;
        }
        
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    // Caso especial: eliminar la cabeza
    if (condicion(this.cabeza.dato)) {
      const datoEliminado = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;
      this.tamanio--;
      
      // Si la lista quedó vacía, actualizar cola
      if (this.estaVacia()) {
        this.cola = null;
      }
      return datoEliminado;
    }

    // Buscar el nodo a eliminar, manteniendo referencia al anterior
    let anterior = this.cabeza;
    let actual = this.cabeza.siguiente;
    
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const datoEliminado = actual.dato;
        anterior.siguiente = actual.siguiente;
        
        // Si eliminamos la cola, actualizar cola
        if (actual === this.cola) {
          this.cola = anterior;
        }
        
        this.tamanio--;
        return datoEliminado;
      }
      anterior = actual;
      actual = actual.siguiente;
    }

    // No encontrado
    return null;
  }
}

module.exports = ListaEnlazada;