import { mascotaDesdeApi } from './mascota.dto'
import { citaDesdeApi } from './cita.dto'

export const ESTADOS_VACUNA = {
  VENCIDA: { texto: 'Vencida', color: 'danger' },
  POR_VENCER: { texto: 'Por vencer', color: 'warning' },
  VIGENTE: { texto: 'Vigente', color: 'success' },
}

export function vacunaDesdeApi(dto) {
  return {
    id: dto.id,
    mascotaId: dto.mascotaId,
    mascotaNombre: dto.mascotaNombre,
    duenoId: dto.duenoId,
    duenoNombre: dto.duenoNombre,
    nombre: dto.nombre,
    fechaAplicacion: dto.fechaAplicacion,
    fechaVencimiento: dto.fechaVencimiento,
    lote: dto.lote || '',
    diasParaVencer: dto.diasParaVencer,
    estado: dto.estado,
  }
}

export function atencionDesdeApi(dto) {
  return {
    id: dto.id,
    citaId: dto.citaId,
    servicioNombre: dto.servicioNombre || '',
    fecha: dto.fecha ? dto.fecha.slice(0, 10) : '',
    hora: dto.fecha ? dto.fecha.slice(11, 16) : '',
    diagnostico: dto.diagnostico,
    tratamiento: dto.tratamiento || '',
    medicamentos: dto.medicamentos || '',
    pesoKg: dto.pesoKg ?? '',
    proximoControl: dto.proximoControl || '',
    registradoPor: dto.registradoPor,
  }
}

export function historialDesdeApi(dto) {
  return {
    mascota: mascotaDesdeApi(dto.mascota),
    atenciones: dto.atenciones.map(atencionDesdeApi),
    vacunas: dto.vacunas.map(vacunaDesdeApi),
    citas: dto.citas.map(citaDesdeApi),
  }
}

function textoOpcional(valor) {
  const limpio = (valor || '').trim()
  return limpio || null
}

export function vacunaRequestDto(formulario) {
  return {
    nombre: formulario.nombre.trim(),
    fechaAplicacion: formulario.fechaAplicacion,
    fechaVencimiento: formulario.fechaVencimiento,
    lote: textoOpcional(formulario.lote),
  }
}

export function atencionRequestDto(formulario) {
  return {
    citaId: formulario.citaId ? Number(formulario.citaId) : null,
    diagnostico: formulario.diagnostico.trim(),
    tratamiento: textoOpcional(formulario.tratamiento),
    medicamentos: textoOpcional(formulario.medicamentos),
    pesoKg: formulario.pesoKg === '' ? null : Number(formulario.pesoKg),
    proximoControl: formulario.proximoControl || null,
    vacunas: formulario.vacuna && formulario.vacuna.nombre.trim() ? [vacunaRequestDto(formulario.vacuna)] : [],
  }
}

export function textoAvisoVacuna(vacuna) {
  if (vacuna.diasParaVencer < 0) {
    const dias = Math.abs(vacuna.diasParaVencer)
    return `${vacuna.nombre} de ${vacuna.mascotaNombre} venció hace ${dias} ${dias === 1 ? 'día' : 'días'}`
  }
  if (vacuna.diasParaVencer === 0) return `${vacuna.nombre} de ${vacuna.mascotaNombre} vence hoy`
  return `${vacuna.nombre} de ${vacuna.mascotaNombre} vence en ${vacuna.diasParaVencer} ${vacuna.diasParaVencer === 1 ? 'día' : 'días'}`
}
