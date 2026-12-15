import { api } from './api'
import { disponibilidadDesdeApi } from '../dto/disponibilidad.dto'

export async function obtenerDisponibilidad(fecha) {
  const respuesta = await api.get('/disponibilidad', { params: { fecha } })
  return disponibilidadDesdeApi(respuesta.data)
}
