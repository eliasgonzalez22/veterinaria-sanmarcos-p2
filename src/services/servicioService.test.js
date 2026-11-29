vi.mock('./api', () => ({
  api: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() },
}))

import { api } from './api'
import {
  listarServicios,
  obtenerServicio,
  crearServicio,
  actualizarServicio,
  desactivarServicio,
} from './servicioService'

const desdeApi = {
  id: 1,
  codigo: 'SV001',
  categoria: 'Consultas',
  nombre: 'Consulta general',
  especie: 'Perro / Gato',
  duracion: 30,
  precio: 15000,
  obs: null,
  activo: true,
}

describe('servicioService (API)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('listarServicios hace GET /servicios y adapta la respuesta', async () => {
    api.get.mockResolvedValue({ status: 200, data: [desdeApi] })

    const lista = await listarServicios()

    expect(api.get).toHaveBeenCalledWith('/servicios')
    expect(lista[0]).toMatchObject({ codigo: 'SV001', duracion: '30 min', duracionMinutos: 30, obs: '' })
  })

  it('obtenerServicio hace GET /servicios/{id}', async () => {
    api.get.mockResolvedValue({ status: 200, data: desdeApi })

    const servicio = await obtenerServicio(1)

    expect(api.get).toHaveBeenCalledWith('/servicios/1')
    expect(servicio.nombre).toBe('Consulta general')
  })

  it('crearServicio hace POST /servicios con el DTO', async () => {
    const dto = { codigo: 'OT010', categoria: 'Otros', nombre: 'Baño medicado', especie: 'Perro', duracion: 40, precio: 12000, obs: null }
    api.post.mockResolvedValue({ status: 201, data: { id: 32, ...dto, activo: true } })

    const creado = await crearServicio(dto)

    expect(api.post).toHaveBeenCalledWith('/servicios', dto)
    expect(creado.id).toBe(32)
  })

  it('actualizarServicio hace PUT /servicios/{id}', async () => {
    api.put.mockResolvedValue({ status: 200, data: { ...desdeApi, precio: 18000 } })

    const actualizado = await actualizarServicio(1, { ...desdeApi, precio: 18000 })

    expect(api.put).toHaveBeenCalledWith('/servicios/1', { ...desdeApi, precio: 18000 })
    expect(actualizado.precio).toBe(18000)
  })

  it('desactivarServicio hace DELETE /servicios/{id}', async () => {
    api.delete.mockResolvedValue({ status: 204 })

    await desactivarServicio(1)

    expect(api.delete).toHaveBeenCalledWith('/servicios/1')
  })

  it('propaga el 403 cuando el rol no es ADMINISTRADOR', async () => {
    api.post.mockRejectedValue({ response: { status: 403, data: { mensaje: 'Sin permiso' } } })

    await expect(crearServicio({})).rejects.toMatchObject({ response: { status: 403 } })
  })
})
