const Nodo = require('./Nodo');

class Pila {
  constructor() {
    this.tope = null;
    this.tamanio = 0;
  }

  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.tamanio++;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.tamanio--;
    return dato;
  }

  verTope() {
    if (this.estaVacia()) {
      return null;
    }
    return this.tope.dato;
  }

  estaVacia() {
    return this.tope === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  // Para debugging: convierte a array (tope primero)
  aArreglo() {
    const resultado = [];
    let actual = this.tope;
    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

module.exports = Pila;