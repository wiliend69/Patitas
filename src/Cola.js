const Nodo = require('./Nodo');

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.tamanio = 0;
  }

  encolar(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nuevoNodo;
      this.final = nuevoNodo;
    } else {
      this.final.siguiente = nuevoNodo;
      this.final = nuevoNodo;
    }

    this.tamanio++;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.tamanio--;

    // Si la cola quedó vacía, actualizar final también
    if (this.estaVacia()) {
      this.final = null;
    }

    return dato;
  }

  verFrente() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }

  estaVacia() {
    return this.frente === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = Cola;