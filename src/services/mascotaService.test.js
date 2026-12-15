vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

import { api } from './api'
import {
  listarMascotas,
  crearMascota,
  actualizarMascota,
  desactivarMascota,
  obtenerHistorial,
  registrarAtencion,
  registrarVacuna,
  listarVacunasPorVencer,
} from './mascotaService'

const mascota = {
  id: 4, duenoId: 3, duenoNombre: 'Ana', duenoEmail: 'dueno@sanmarcos.cl', nombre: 'Luna', especie: 'Perro',
  raza: null, sexo: 'HEMBRA', fechaNacimiento: '2022-03-15', pesoKg: 12.5, observaciones: null, activo: true,
  fechaRegistro: '2026-12-01T10:00:00',
}
const vacuna = {
  id: 9, mascotaId: 4, mascotaNombre: 'Luna', duenoId: 3, duenoNombre: 'Ana', nombre: 'Antirrábica',
  fechaAplicacion: '2025-12-20', fechaVencimiento: '2026-12-20', lote: null, diasParaVencer: 6, estado: 'POR_VENCER',
}

describe('mascotaService (API)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('listarMascotas hace GET /mascotas y, si se indica, filtra por dueño', async () => {
    api.get.mockResolvedValue({ status: 200, data: [mascota] })
    const lista = await listarMascotas()
    expect(api.get).toHaveBeenCalledWith('/mascotas', { params: undefined })
    expect(lista[0]).toMatchObject({ nombre: 'Luna', raza: '', fechaRegistro: '2026-12-01' })
    await listarMascotas(3)
    expect(api.get).toHaveBeenLastCalledWith('/mascotas', { params: { duenoId: 3 } })
  })

  it('crearMascota, actualizarMascota y desactivarMascota usan POST, PUT y DELETE', async () => {
    api.post.mockResolvedValue({ status: 201, data: mascota })
    api.put.mockResolvedValue({ status: 200, data: mascota })
    api.delete.mockResolvedValue({ status: 204 })
    await crearMascota({ nombre: 'Luna' })
    await actualizarMascota(4, { nombre: 'Luna' })
    await desactivarMascota(4)
    expect(api.post).toHaveBeenCalledWith('/mascotas', { nombre: 'Luna' })
    expect(api.put).toHaveBeenCalledWith('/mascotas/4', { nombre: 'Luna' })
    expect(api.delete).toHaveBeenCalledWith('/mascotas/4')
  })

  it('obtenerHistorial adapta ficha, atenciones, vacunas y citas', async () => {
    api.get.mockResolvedValue({
      status: 200,
      data: {
        mascota,
        atenciones: [{ id: 1, mascotaId: 4, citaId: null, fecha: '2026-12-10T11:00:00', diagnostico: 'Sano', registradoPor: 'Rita' }],
        vacunas: [vacuna],
        citas: [],
      },
    })
    const historial = await obtenerHistorial(4)
    expect(api.get).toHaveBeenCalledWith('/mascotas/4/historial')
    expect(historial.atenciones[0]).toMatchObject({ fecha: '2026-12-10', hora: '11:00', tratamiento: '' })
    expect(historial.vacunas[0].estado).toBe('POR_VENCER')
  })

  it('propaga el 403 cuando un dueño pide el historial de una mascota ajena', async () => {
    api.get.mockRejectedValue({ response: { status: 403 } })
    await expect(obtenerHistorial(99)).rejects.toMatchObject({ response: { status: 403 } })
  })

  it('registrarAtencion y registrarVacuna hacen POST a la mascota', async () => {
    api.post.mockResolvedValueOnce({ status: 201, data: { id: 1 } }).mockResolvedValueOnce({ status: 201, data: vacuna })
    await registrarAtencion(4, { diagnostico: 'Sano' })
    const creada = await registrarVacuna(4, { nombre: 'Antirrábica' })
    expect(api.post).toHaveBeenNthCalledWith(1, '/mascotas/4/atenciones', { diagnostico: 'Sano' })
    expect(api.post).toHaveBeenNthCalledWith(2, '/mascotas/4/vacunas', { nombre: 'Antirrábica' })
    expect(creada.lote).toBe('')
  })

  it('listarVacunasPorVencer pide los avisos con los días de anticipación', async () => {
    api.get.mockResolvedValue({ status: 200, data: [vacuna] })
    const avisos = await listarVacunasPorVencer()
    expect(api.get).toHaveBeenCalledWith('/vacunas/por-vencer', { params: { dias: 30 } })
    expect(avisos).toHaveLength(1)
  })
})
