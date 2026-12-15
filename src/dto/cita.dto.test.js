import { citaRequestDto, cambioEstadoRequestDto, citaDesdeApi, estaCerrada } from './cita.dto'

describe('cita.dto', () => {
  it('arma el request con la mascota registrada, el motivo y la fecha y hora en formato ISO', () => {
    const dto = citaRequestDto({ servicioId: 1, mascotaId: 4, motivo: ' Control anual ', fecha: '2026-12-10', hora: '10:30' })
    expect(dto).toEqual({ servicioId: 1, mascotaId: 4, motivo: 'Control anual', fechaHora: '2026-12-10T10:30:00' })
  })

  it('envía el motivo vacío como null', () => {
    expect(citaRequestDto({ servicioId: 1, mascotaId: 4, motivo: '  ', fecha: '2026-12-10', hora: '09:00' }).motivo).toBeNull()
  })

  it('agrega el nuevo horario solo al reprogramar', () => {
    expect(cambioEstadoRequestDto('confirmada')).toEqual({ estado: 'CONFIRMADA' })
    expect(cambioEstadoRequestDto('reprogramada', '2026-12-11', '11:00')).toEqual({
      estado: 'REPROGRAMADA',
      nuevaFechaHora: '2026-12-11T11:00:00',
    })
  })

  it('adapta la respuesta y detecta las citas cerradas', () => {
    const cita = citaDesdeApi({
      id: 1, duenoId: 3, duenoNombre: 'Ana', duenoEmail: 'a@b.cl', servicioId: 1, servicioNombre: 'Consulta',
      servicioPrecio: 15000, mascotaNombre: 'Luna', mascotaEspecie: 'Perro', fechaHora: '2026-12-10T10:30:00',
      estado: 'CANCELADA', observacionClinica: null,
    })
    expect(cita.estado).toBe('cancelada')
    expect(cita.hora).toBe('10:30')
    expect(estaCerrada(cita)).toBe(true)
  })
})
