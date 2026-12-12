export function buscarRescatistaDisponible(rescatistas, zona) {
  if (!Array.isArray(rescatistas)) {
    throw new Error('La lista de rescatistas debe ser un arreglo.');
  }
  if (!zona || typeof zona !== 'string' || zona.trim() === '') {
    throw new Error('La zona de búsqueda es obligatoria.');
  }

  const zonaNormalizada = zona.trim().toLowerCase();
  return (
    rescatistas.find(
      (r) => r.disponible === true && r.zona.trim().toLowerCase() === zonaNormalizada
    ) || null
  );
}
