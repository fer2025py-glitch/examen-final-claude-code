export function crearReporte({ ubicacion, descripcion, urgente = false }) {
  if (!ubicacion || typeof ubicacion !== 'string' || ubicacion.trim() === '') {
    throw new Error('La ubicación del enjambre es obligatoria.');
  }
  if (!descripcion || typeof descripcion !== 'string') {
    throw new Error('La descripción del reporte es obligatoria.');
  }

  return {
    id: Date.now(),
    ubicacion: ubicacion.trim(),
    descripcion: descripcion.trim(),
    urgente: Boolean(urgente),
    estado: 'pendiente'
  };
}
