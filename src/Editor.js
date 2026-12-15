const RegistroClinico = require('./RegistroClinico');
const Pila = require('./Pila');

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    // Ejecutar la acción
    this.registro.registrarAtencion(mascota, atencion);

    // Guardar acción para deshacer: { tipo: 'agregar', mascota, atencion }
    this.pilaDeshacer.apilar({
      tipo: 'agregar',
      mascota,
      atencion
    });

    // Regla: acción nueva vacía la pila de rehacer
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) {
      return null; // No hay historial
    }

    // Ejecutar la acción
    const atencionEliminada = historial.eliminar(condicion);
    
    if (atencionEliminada === null) {
      return null; // No se encontró nada para eliminar
    }

    // Guardar acción para deshacer: { tipo: 'eliminar', mascota, atencionEliminada }
    this.pilaDeshacer.apilar({
      tipo: 'eliminar',
      mascota,
      atencion: atencionEliminada
    });

    // Regla: acción nueva vacía la pila de rehacer
    this.pilaRehacer = new Pila();

    return atencionEliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return { exito: false, mensaje: 'Nada que deshacer' };
    }

    const accion = this.pilaDeshacer.desapilar();

    if (accion.tipo === 'agregar') {
      // Revertir agregar = eliminar esa atención
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) {
        historial.eliminar(a => 
          a.fecha === accion.atencion.fecha && 
          a.motivo === accion.atencion.motivo &&
          a.veterinario === accion.atencion.veterinario &&
          a.costo === accion.atencion.costo
        );
      }
    } else if (accion.tipo === 'eliminar') {
      // Revertir eliminar = volver a agregar esa atención
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    // Mover a pila de rehacer
    this.pilaRehacer.apilar(accion);

    return { exito: true, accion };
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return { exito: false, mensaje: 'Nada que rehacer' };
    }

    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === 'agregar') {
      // Rehacer agregar = volver a agregar
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === 'eliminar') {
      // Rehacer eliminar = volver a eliminar
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) {
        historial.eliminar(a => 
          a.fecha === accion.atencion.fecha && 
          a.motivo === accion.atencion.motivo &&
          a.veterinario === accion.atencion.veterinario &&
          a.costo === accion.atencion.costo
        );
      }
    }

    // Mover a pila de deshacer
    this.pilaDeshacer.apilar(accion);

    return { exito: true, accion };
  }

  // Métodos de consulta
  obtenerHistorial(mascota) {
    return this.registro.obtenerHistorial(mascota);
  }

  obtenerMascotas() {
    return this.registro.obtenerMascotas();
  }

  // Estado de las pilas (para debugging)
  estadoPilas() {
    return {
      deshacer: this.pilaDeshacer.aArreglo().map(a => `${a.tipo}: ${a.mascota}/${a.atencion.motivo}`),
      rehacer: this.pilaRehacer.aArreglo().map(a => `${a.tipo}: ${a.mascota}/${a.atencion.motivo}`)
    };
  }
}

module.exports = Editor;