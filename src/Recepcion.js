const Cola = require('./Cola');

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    // turno: { mascota, tipo, motivo, horaLlegada (en minutos) }
    if (turno.tipo === 'Urgencia') {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  llamarSiguiente() {
    // Prioridad: urgencias primero
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    if (!this.generales.estaVacia()) {
      return this.generales.desencolar();
    }
    return null; // Ambas vacías
  }

  hayEsperando() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }

  obtenerProximo() {
    // Ver quién sería el siguiente sin desencolar
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.verFrente();
    }
    if (!this.generales.estaVacia()) {
      return this.generales.verFrente();
    }
    return null;
  }

  estadisticas() {
    return {
      urgenciasEsperando: this.urgencias.obtenerTamanio(),
      generalesEsperando: this.generales.obtenerTamanio(),
      totalEsperando: this.urgencias.obtenerTamanio() + this.generales.obtenerTamanio()
    };
  }
}

module.exports = Recepcion;