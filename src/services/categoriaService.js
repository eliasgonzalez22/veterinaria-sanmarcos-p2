import { api } from './api'
import { categoriaDesdeApi } from '../dto/categoria.dto'

export async function listarCategorias() {
  const respuesta = await api.get('/categorias')
  return respuesta.data.map(categoriaDesdeApi)
}

export async function crearCategoria(dto) {
  const respuesta = await api.post('/categorias', dto)
  return categoriaDesdeApi(respuesta.data)
}

export async function actualizarCategoria(id, dto) {
  const respuesta = await api.put(`/categorias/${id}`, dto)
  return categoriaDesdeApi(respuesta.data)
}

export async function desactivarCategoria(id) {
  await api.delete(`/categorias/${id}`)
}
