vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), patch: vi.fn() },
}))

import { api } from './api'
import {
  listarCitas,
  obtenerCita,
  crearCita,
  cambiarEstadoCita,
  guardarSolicitudEnCurso,
  obtenerSolicitudEnCurso,
  limpiarSolicitudEnCurso,
} from './citaService'

const desdeApi = {
  id: 7,
  duenoId: 3,
  duenoNombre: 'Ana Duena',
  duenoEmail: 'dueno@sanmarcos.cl',
  servicioId: 1,
  servicioCodigo: 'SV001',
  servicioNombre: 'Consulta general',
  servicioPrecio: 15000,
  mascotaNombre: 'Luna',
  mascotaEspecie: 'Perro',
  mascotaRaza: null,
  fechaHora: '2026-12-10T10:30:00',
  motivo: null,
  estado: 'PENDIENTE',
  observacionClinica: null,
}

describe('citaService (API)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
  })

  it('listarCitas hace GET /citas y adapta cada cita', async () => {
    api.get.mockResolvedValue({ status: 200, data: [desdeApi] })

    const citas = await listarCitas()

    expect(api.get).toHaveBeenCalledWith('/citas')
    expect(citas[0]).toMatchObject({ id: 7, mascota: 'Luna', fecha: '2026-12-10', hora: '10:30', estado: 'pendiente' })
  })

  it('obtenerCita hace GET /citas/{id}', async () => {
    api.get.mockResolvedValue({ status: 200, data: desdeApi })

    const cita = await obtenerCita(7)

    expect(api.get).toHaveBeenCalledWith('/citas/7')
    expect(cita.servicioNombre).toBe('Consulta general')
  })

  it('crearCita hace POST /citas con el DTO', async () => {
    const dto = { servicioId: 1, mascotaNombre: 'Luna', mascotaEspecie: 'Perro', fechaHora: '2026-12-10T10:30:00' }
    api.post.mockResolvedValue({ status: 201, data: desdeApi })

    const cita = await crearCita(dto)

    expect(api.post).toHaveBeenCalledWith('/citas', dto)
    expect(cita.id).toBe(7)
  })

  it('propaga el 409 cuando el horario está ocupado', async () => {
    api.post.mockRejectedValue({ response: { status: 409, data: { mensaje: 'Ya existe una cita agendada para esa fecha y hora' } } })

    await expect(crearCita({})).rejects.toMatchObject({ response: { status: 409 } })
  })

  it('cambiarEstadoCita hace PATCH /citas/{id}/estado', async () => {
    api.patch.mockResolvedValue({ status: 200, data: { ...desdeApi, estado: 'CONFIRMADA' } })

    const cita = await cambiarEstadoCita(7, { estado: 'CONFIRMADA' })

    expect(api.patch).toHaveBeenCalledWith('/citas/7/estado', { estado: 'CONFIRMADA' })
    expect(cita.estado).toBe('confirmada')
  })

  it('propaga el 403 cuando un dueño intenta confirmar', async () => {
    api.patch.mockRejectedValue({ response: { status: 403, data: { mensaje: 'Un dueno solo puede cancelar su propia cita' } } })

    await expect(cambiarEstadoCita(7, { estado: 'CONFIRMADA' })).rejects.toMatchObject({ response: { status: 403 } })
  })

  it('guarda y limpia la solicitud en curso', () => {
    guardarSolicitudEnCurso({ mascota: 'Luna' })
    expect(obtenerSolicitudEnCurso().mascota).toBe('Luna')
    limpiarSolicitudEnCurso()
    expect(obtenerSolicitudEnCurso()).toBeNull()
  })
})
