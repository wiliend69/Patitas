const ListaEnlazada = require('./ListaEnlazada');

class RegistroClinico {
  constructor() {
    this.historiales = new Map(); // clave: nombre mascota, valor: ListaEnlazada
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    const historial = this.historiales.get(mascota);
    historial.agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  obtenerMascotas() {
    return Array.from(this.historiales.keys());
  }

  obtenerTodasLasMascotas() {
    const resultado = {};
    for (const [mascota, historial] of this.historiales) {
      resultado[mascota] = historial.aArreglo();
    }
    return resultado;
  }
}

module.exports = RegistroClinico;