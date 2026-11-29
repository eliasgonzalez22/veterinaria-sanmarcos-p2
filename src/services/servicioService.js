import { api } from './api'
import { servicioDesdeApi } from '../dto/servicio.dto'

export async function listarServicios() {
  const respuesta = await api.get('/servicios')
  return respuesta.data.map(servicioDesdeApi)
}

export async function obtenerServicio(id) {
  const respuesta = await api.get(`/servicios/${id}`)
  return servicioDesdeApi(respuesta.data)
}

export async function crearServicio(dto) {
  const respuesta = await api.post('/servicios', dto)
  return servicioDesdeApi(respuesta.data)
}

export async function actualizarServicio(id, dto) {
  const respuesta = await api.put(`/servicios/${id}`, dto)
  return servicioDesdeApi(respuesta.data)
}

export async function desactivarServicio(id) {
  await api.delete(`/servicios/${id}`)
}
