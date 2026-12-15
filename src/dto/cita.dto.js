export const ESTADOS_CERRADOS = ['atendida', 'cancelada']

export function fechaHoraIso(fecha, hora) {
  return `${fecha}T${hora.slice(0, 5)}:00`
}

export function citaRequestDto(solicitud) {
  const motivo = (solicitud.motivo || '').trim()
  return {
    servicioId: solicitud.servicioId,
    mascotaId: solicitud.mascotaId,
    fechaHora: fechaHoraIso(solicitud.fecha, solicitud.hora),
    motivo: motivo || null,
  }
}

export function cambioEstadoRequestDto(estado, nuevaFecha, nuevaHora) {
  const dto = { estado: estado.toUpperCase() }
  if (nuevaFecha && nuevaHora) {
    dto.nuevaFechaHora = fechaHoraIso(nuevaFecha, nuevaHora)
  }
  return dto
}

export function citaDesdeApi(dto) {
  return {
    id: dto.id,
    comprobante: dto.comprobante || '',
    duenoId: dto.duenoId,
    nombre: dto.duenoNombre,
    email: dto.duenoEmail,
    servicioId: dto.servicioId,
    servicioNombre: dto.servicioNombre,
    precio: dto.servicioPrecio,
    mascotaId: dto.mascotaId ?? null,
    mascota: dto.mascotaNombre,
    especie: dto.mascotaEspecie,
    fecha: dto.fechaHora.slice(0, 10),
    hora: dto.fechaHora.slice(11, 16),
    estado: dto.estado.toLowerCase(),
    observacion: dto.observacionClinica || '',
    motivo: dto.motivo || '',
    duracion: dto.servicioDuracion ?? null,
    creadaEl: dto.fechaCreacion ? dto.fechaCreacion.slice(0, 16).replace('T', ' ') : '',
  }
}

export function estaCerrada(cita) {
  return ESTADOS_CERRADOS.includes(cita.estado)
}
