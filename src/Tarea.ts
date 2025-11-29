class Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  estado: string;
  prioridad: string;

  constructor(id: number, titulo: string, descripcion: string, estado: string, prioridad: string) {
    this.id = id;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.estado = estado;
    this.prioridad = prioridad;
  }
}
