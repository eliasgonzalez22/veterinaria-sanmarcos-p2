import { api } from './api'
import { mascotaDesdeApi } from '../dto/mascota.dto'
import { historialDesdeApi, vacunaDesdeApi } from '../dto/historial.dto'

export async function listarMascotas(duenoId) {
  const respuesta = await api.get('/mascotas', { params: duenoId ? { duenoId } : undefined })
  return respuesta.data.map(mascotaDesdeApi)
}

export async function obtenerMascota(id) {
  const respuesta = await api.get(`/mascotas/${id}`)
  return mascotaDesdeApi(respuesta.data)
}

export async function crearMascota(dto) {
  const respuesta = await api.post('/mascotas', dto)
  return mascotaDesdeApi(respuesta.data)
}

export async function actualizarMascota(id, dto) {
  const respuesta = await api.put(`/mascotas/${id}`, dto)
  return mascotaDesdeApi(respuesta.data)
}

export async function desactivarMascota(id) {
  await api.delete(`/mascotas/${id}`)
}

export async function obtenerHistorial(id) {
  const respuesta = await api.get(`/mascotas/${id}/historial`)
  return historialDesdeApi(respuesta.data)
}

export async function registrarAtencion(mascotaId, dto) {
  const respuesta = await api.post(`/mascotas/${mascotaId}/atenciones`, dto)
  return respuesta.data
}

export async function registrarVacuna(mascotaId, dto) {
  const respuesta = await api.post(`/mascotas/${mascotaId}/vacunas`, dto)
  return vacunaDesdeApi(respuesta.data)
}

export async function listarVacunasPorVencer(dias = 30) {
  const respuesta = await api.get('/vacunas/por-vencer', { params: { dias } })
  return respuesta.data.map(vacunaDesdeApi)
}
