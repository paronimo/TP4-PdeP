class GestorTareas {
  private tareas: Tarea[] = [];
  private ultimoID = 0;

  agregarTarea(titulo: string, descripcion: string, estado: string, prioridad: string) {
    const nueva = new Tarea(++this.ultimoID, titulo, descripcion, estado, prioridad);
    this.tareas.push(nueva);
    return nueva;
  }

  buscarTarea(id: number) {
    return this.tareas.find(t => t.id === id) || null;
  }

  editarTarea(id: number, datos: { titulo?: string; descripcion?: string; estado?: string; prioridad?: string }) {
    const tarea = this.buscarTarea(id);
    if (!tarea) return null;

    if (datos.titulo !== undefined) tarea.titulo = datos.titulo;
    if (datos.descripcion !== undefined) tarea.descripcion = datos.descripcion;
    if (datos.estado !== undefined) tarea.estado = datos.estado;
    if (datos.prioridad !== undefined) tarea.prioridad = datos.prioridad;

    return tarea;
  }

  eliminarTarea(id: number) {
    const i = this.tareas.findIndex(t => t.id === id);
    if (i === -1) return false;
    this.tareas.splice(i, 1);
    return true;
  }

  filtrarTareas(criterio: { estado?: string; prioridad?: string }) {
    return this.tareas.filter(t => {
      if (criterio.estado && t.estado !== criterio.estado) return false;
      if (criterio.prioridad && t.prioridad !== criterio.prioridad) return false;
      return true;
    });
  }

  mostrarTareas() {
    return this.tareas;
  }
}
