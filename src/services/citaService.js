import { api } from './api'
import { citaDesdeApi } from '../dto/cita.dto'

const CLAVE_EN_CURSO = 'solicitudEnCurso'

export async function listarCitas() {
  const respuesta = await api.get('/citas')
  return respuesta.data.map(citaDesdeApi)
}

export async function obtenerCita(id) {
  const respuesta = await api.get(`/citas/${id}`)
  return citaDesdeApi(respuesta.data)
}

export async function crearCita(dto) {
  const respuesta = await api.post('/citas', dto)
  return citaDesdeApi(respuesta.data)
}

export async function cambiarEstadoCita(id, dto) {
  const respuesta = await api.patch(`/citas/${id}/estado`, dto)
  return citaDesdeApi(respuesta.data)
}

export function guardarSolicitudEnCurso(datos) {
  sessionStorage.setItem(CLAVE_EN_CURSO, JSON.stringify(datos))
}

export function obtenerSolicitudEnCurso() {
  try {
    const guardado = sessionStorage.getItem(CLAVE_EN_CURSO)
    return guardado ? JSON.parse(guardado) : null
  } catch {
    return null
  }
}

export function limpiarSolicitudEnCurso() {
  sessionStorage.removeItem(CLAVE_EN_CURSO)
}
