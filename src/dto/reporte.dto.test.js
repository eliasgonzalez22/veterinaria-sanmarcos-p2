import { rangoMesActual, validarRango, reporteDesdeApi } from './reporte.dto'

describe('reporte.dto', () => {
  it('el rango por defecto va del día 1 del mes hasta hoy', () => {
    expect(rangoMesActual(new Date('2026-12-14T12:00:00'))).toEqual({ desde: '2026-12-01', hasta: '2026-12-14' })
  })

  it('valida que el rango esté completo y en orden', () => {
    expect(validarRango('', '2026-12-14')).toBe('Indica las dos fechas del período')
    expect(validarRango('2026-12-15', '2026-12-14')).toBe('La fecha desde no puede ser posterior a la fecha hasta')
    expect(validarRango('2026-12-01', '2026-12-14')).toBe('')
  })

  it('convierte las citas por estado en filas con nombre legible', () => {
    const reporte = reporteDesdeApi({
      desde: '2026-12-01', hasta: '2026-12-14', totalAtenciones: 2, totalCitas: 3,
      citasPorEstado: { PENDIENTE: 1, ATENDIDA: 2 }, atencionesPorServicio: [], atencionesPorDia: [],
      pacientesNuevos: 0, duenosNuevos: 0, ingresosAtendidos: 30000, detallePacientesNuevos: [],
    })
    expect(reporte.citasPorEstado).toEqual([
      { estado: 'PENDIENTE', nombre: 'Pendientes', cantidad: 1 },
      { estado: 'ATENDIDA', nombre: 'Atendidas', cantidad: 2 },
    ])
  })
})
