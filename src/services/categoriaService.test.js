vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

import { api } from './api'
import { listarCategorias, crearCategoria, actualizarCategoria, desactivarCategoria } from './categoriaService'

const desdeApi = { id: 2, nombre: 'Vacunación', descripcion: null, activo: true, cantidadServicios: 6 }

describe('categoriaService (API)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('listarCategorias hace GET /categorias y adapta la respuesta', async () => {
    api.get.mockResolvedValue({ status: 200, data: [desdeApi] })
    const lista = await listarCategorias()
    expect(api.get).toHaveBeenCalledWith('/categorias')
    expect(lista[0]).toEqual({ id: 2, nombre: 'Vacunación', descripcion: '', activo: true, cantidadServicios: 6 })
  })

  it('crearCategoria hace POST /categorias con el DTO', async () => {
    api.post.mockResolvedValue({ status: 201, data: { ...desdeApi, id: 7, nombre: 'Dermatología' } })
    const creada = await crearCategoria({ nombre: 'Dermatología', descripcion: null })
    expect(api.post).toHaveBeenCalledWith('/categorias', { nombre: 'Dermatología', descripcion: null })
    expect(creada.id).toBe(7)
  })

  it('actualizarCategoria hace PUT /categorias/{id}', async () => {
    api.put.mockResolvedValue({ status: 200, data: { ...desdeApi, activo: false } })
    const actualizada = await actualizarCategoria(2, { nombre: 'Vacunación', activo: false })
    expect(api.put).toHaveBeenCalledWith('/categorias/2', { nombre: 'Vacunación', activo: false })
    expect(actualizada.activo).toBe(false)
  })

  it('desactivarCategoria propaga el 409 cuando tiene servicios activos', async () => {
    api.delete.mockRejectedValue({ response: { status: 409, data: { mensaje: 'tiene servicios activos' } } })
    await expect(desactivarCategoria(2)).rejects.toMatchObject({ response: { status: 409 } })
    expect(api.delete).toHaveBeenCalledWith('/categorias/2')
  })
})
