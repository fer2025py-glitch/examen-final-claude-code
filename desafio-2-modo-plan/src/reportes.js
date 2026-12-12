import { buscarRescatistaDisponible } from './rescatistas.js';

export function crearReporte({ ubicacion, zona, descripcion, urgente = false }) {
  if (!ubicacion || typeof ubicacion !== 'string' || ubicacion.trim() === '') {
    throw new Error('La ubicación del enjambre es obligatoria.');
  }
  if (!zona || typeof zona !== 'string' || zona.trim() === '') {
    throw new Error('La zona del reporte es obligatoria.');
  }
  if (!descripcion || typeof descripcion !== 'string') {
    throw new Error('La descripción del reporte es obligatoria.');
  }

  return {
    id: Date.now(),
    ubicacion: ubicacion.trim(),
    zona: zona.trim(),
    descripcion: descripcion.trim(),
    urgente: Boolean(urgente),
    estado: 'pendiente',
    rescatistaAsignado: null
  };
}

export function asignarRescatista(reporte, rescatistas) {
  if (!reporte || typeof reporte !== 'object') {
    throw new Error('El reporte es obligatorio.');
  }

  const rescatista = buscarRescatistaDisponible(rescatistas, reporte.zona);
  if (!rescatista) {
    throw new Error(`No hay rescatistas disponibles en la zona ${reporte.zona}.`);
  }

  return {
    ...reporte,
    estado: 'asignado',
    rescatistaAsignado: rescatista.nombre
  };
}

export function listarReportes(reportes, { pagina = 1, limite = 5, estado } = {}) {
  if (!Array.isArray(reportes)) {
    throw new Error('La lista de reportes debe ser un arreglo.');
  }
  if (pagina < 1 || limite < 1) {
    throw new Error('La página y el límite deben ser mayores a cero.');
  }

  const filtrados = estado
    ? reportes.filter((r) => r.estado === estado)
    : reportes;

  const inicio = (pagina - 1) * limite;
  return {
    total: filtrados.length,
    pagina,
    limite,
    datos: filtrados.slice(inicio, inicio + limite)
  };
}
