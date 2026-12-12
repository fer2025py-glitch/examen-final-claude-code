export function registrarApiario({ nombre, zona, capacidadColmenas }) {
  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('El nombre del apiario es obligatorio.');
  }
  if (!zona || typeof zona !== 'string' || zona.trim() === '') {
    throw new Error('La zona del apiario es obligatoria.');
  }
  if (typeof capacidadColmenas !== 'number' || capacidadColmenas < 1) {
    throw new Error('La capacidad de colmenas debe ser un número mayor a cero.');
  }

  return {
    id: Date.now(),
    nombre: nombre.trim(),
    zona: zona.trim(),
    capacidadColmenas,
    colmenasActuales: 0
  };
}
