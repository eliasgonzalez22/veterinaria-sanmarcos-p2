import { api } from './api'
import { criticosDesdeApi, reporteDesdeApi } from '../dto/reporte.dto'

export async function obtenerCriticos() {
  const respuesta = await api.get('/reportes/criticos')
  return criticosDesdeApi(respuesta.data)
}

export async function obtenerReporteAtenciones(desde, hasta) {
  const respuesta = await api.get('/reportes/atenciones', { params: { desde, hasta } })
  return reporteDesdeApi(respuesta.data)
}
