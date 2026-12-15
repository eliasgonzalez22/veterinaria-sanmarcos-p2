vi.mock('./api', () => ({ api: { get: vi.fn() } }))

import { api } from './api'
import { obtenerCriticos, obtenerReporteAtenciones } from './reporteService'
import { obtenerDisponibilidad } from './disponibilidadService'

describe('reporteService y disponibilidadService (API)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('obtenerDisponibilidad pide los bloques del día', async () => {
    api.get.mockResolvedValue({
      status: 200,
      data: { fecha: '2026-12-15', cerrado: false, total: 20, libres: 19, ocupados: 1, porcentajeOcupacion: 5, critico: false,
        bloques: [{ hora: '09:00', disponible: false, motivo: 'OCUPADO' }, { hora: '09:30', disponible: true, motivo: null }] },
    })
    const dia = await obtenerDisponibilidad('2026-12-15')
    expect(api.get).toHaveBeenCalledWith('/disponibilidad', { params: { fecha: '2026-12-15' } })
    expect(dia.bloques[1]).toEqual({ hora: '09:30', disponible: true, motivo: '' })
  })

  it('obtenerCriticos marca los días críticos y los avisos', async () => {
    api.get.mockResolvedValue({
      status: 200,
      data: {
        umbralLibres: 5,
        proximosDias: [{ fecha: '2026-12-15', cerrado: false, total: 20, libres: 3, ocupados: 17, porcentajeOcupacion: 85, critico: true, bloques: [] }],
        diasCriticos: [{ fecha: '2026-12-15', cerrado: false, total: 20, libres: 3, ocupados: 17, porcentajeOcupacion: 85, critico: true, bloques: [] }],
        citasPendientes: 2, vacunasPorVencer: [], controlesProximos: [],
      },
    })
    const criticos = await obtenerCriticos()
    expect(api.get).toHaveBeenCalledWith('/reportes/criticos')
    expect(criticos.diasCriticos[0].critico).toBe(true)
    expect(criticos.citasPendientes).toBe(2)
  })

  it('obtenerReporteAtenciones envía el período y propaga el 403', async () => {
    api.get.mockRejectedValue({ response: { status: 403 } })
    await expect(obtenerReporteAtenciones('2026-12-01', '2026-12-14')).rejects.toMatchObject({ response: { status: 403 } })
    expect(api.get).toHaveBeenCalledWith('/reportes/atenciones', { params: { desde: '2026-12-01', hasta: '2026-12-14' } })
  })
})
