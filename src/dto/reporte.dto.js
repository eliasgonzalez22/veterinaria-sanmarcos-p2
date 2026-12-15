import { disponibilidadDesdeApi } from './disponibilidad.dto'
import { vacunaDesdeApi } from './historial.dto'
import { mascotaDesdeApi } from './mascota.dto'

export const NOMBRES_ESTADO = {
  PENDIENTE: 'Pendientes',
  CONFIRMADA: 'Confirmadas',
  REPROGRAMADA: 'Reprogramadas',
  ATENDIDA: 'Atendidas',
  CANCELADA: 'Canceladas',
}

export function rangoMesActual(hoy = new Date()) {
  const dos = (n) => String(n).padStart(2, '0')
  const anio = hoy.getFullYear()
  const mes = dos(hoy.getMonth() + 1)
  return { desde: `${anio}-${mes}-01`, hasta: `${anio}-${mes}-${dos(hoy.getDate())}` }
}

export function validarRango(desde, hasta) {
  if (!desde || !hasta) return 'Indica las dos fechas del período'
  if (desde > hasta) return 'La fecha desde no puede ser posterior a la fecha hasta'
  return ''
}

export function criticosDesdeApi(dto) {
  return {
    umbralLibres: dto.umbralLibres,
    proximosDias: dto.proximosDias.map(disponibilidadDesdeApi),
    diasCriticos: dto.diasCriticos.map(disponibilidadDesdeApi),
    citasPendientes: dto.citasPendientes,
    vacunasPorVencer: dto.vacunasPorVencer.map(vacunaDesdeApi),
    controlesProximos: dto.controlesProximos,
  }
}

export function reporteDesdeApi(dto) {
  return {
    desde: dto.desde,
    hasta: dto.hasta,
    totalAtenciones: dto.totalAtenciones,
    totalCitas: dto.totalCitas,
    citasPorEstado: Object.entries(dto.citasPorEstado).map(([estado, cantidad]) => ({
      estado,
      nombre: NOMBRES_ESTADO[estado] || estado,
      cantidad,
    })),
    atencionesPorServicio: dto.atencionesPorServicio,
    atencionesPorDia: dto.atencionesPorDia,
    pacientesNuevos: dto.pacientesNuevos,
    duenosNuevos: dto.duenosNuevos,
    ingresosAtendidos: dto.ingresosAtendidos,
    detallePacientesNuevos: dto.detallePacientesNuevos.map(mascotaDesdeApi),
  }
}
