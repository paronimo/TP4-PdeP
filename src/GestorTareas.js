// 1. agregarTarea (
const agregarTarea = (listaTareas, ultimoID, nuevaTarea) => {
  const tareaConID = {
    ...nuevaTarea,
    id: ultimoID + 1 
  };
  return {
    tareas: Object.freeze([...listaTareas, tareaConID]),
    nuevoID: ultimoID + 1
  };
};

// 2. buscarTarea 
const buscarTarea = (listaTareas, id) =>
  listaTareas.find(t => t.id === id) || null;

// 3. editarTarea (
const editarTarea = (listaTareas, id, datos) =>
  listaTareas.map(tarea => {
    if (tarea.id !== id) {
      return tarea; 
    }
    return Object.freeze({
      ...tarea,
      ...datos,
    });
  });
const eliminarTarea = (listaTareas, id) =>
  listaTareas.filter(t => t.id !== id);

const filtrarTareas = (listaTareas, criterio) =>
  listaTareas.filter(t => {
    if (criterio.estado && t.estado !== criterio.estado) return false;
    if (criterio.prioridad && t.prioridad !== criterio.prioridad) return false;
    return true;
  });