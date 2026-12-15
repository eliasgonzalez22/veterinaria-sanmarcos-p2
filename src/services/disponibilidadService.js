import { api } from './api'

export function disponibilidadDesdeApi(dto) {
  return {
    fecha: dto.fecha,
    cerrado: dto.cerrado,
    total: dto.total,
    libres: dto.libres,
    ocupados: dto.ocupados,
    porcentajeOcupacion: dto.porcentajeOcupacion,
    critico: dto.critico,
    bloques: (dto.bloques || []).map((b) => ({ hora: b.hora, disponible: b.disponible, motivo: b.motivo || '' })),
  }
}

export async function obtenerDisponibilidad(fecha) {
  const respuesta = await api.get('/disponibilidad', { params: { fecha } })
  return disponibilidadDesdeApi(respuesta.data)
}
