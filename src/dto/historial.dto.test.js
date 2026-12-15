import { atencionRequestDto, vacunaRequestDto, textoAvisoVacuna } from './historial.dto'

describe('historial.dto', () => {
  it('arma la atención con la cita y la vacuna aplicada', () => {
    const dto = atencionRequestDto({
      citaId: '12', diagnostico: ' Otitis ', tratamiento: '', medicamentos: 'Otomax', pesoKg: '13', proximoControl: '',
      vacuna: { nombre: 'Antirrábica', fechaAplicacion: '2026-12-14', fechaVencimiento: '2027-12-14', lote: '' },
    })
    expect(dto).toEqual({
      citaId: 12, diagnostico: 'Otitis', tratamiento: null, medicamentos: 'Otomax', pesoKg: 13, proximoControl: null,
      vacunas: [{ nombre: 'Antirrábica', fechaAplicacion: '2026-12-14', fechaVencimiento: '2027-12-14', lote: null }],
    })
  })

  it('sin vacuna ni cita envía una lista vacía y citaId null', () => {
    const dto = atencionRequestDto({ citaId: '', diagnostico: 'Sano', pesoKg: '', vacuna: null })
    expect(dto.citaId).toBeNull()
    expect(dto.vacunas).toEqual([])
    expect(vacunaRequestDto({ nombre: ' Triple ', fechaAplicacion: 'a', fechaVencimiento: 'b', lote: 'L1' }).nombre).toBe('Triple')
  })

  it('redacta el aviso según los días para vencer', () => {
    const base = { nombre: 'Antirrábica', mascotaNombre: 'Luna' }
    expect(textoAvisoVacuna({ ...base, diasParaVencer: 5 })).toBe('Antirrábica de Luna vence en 5 días')
    expect(textoAvisoVacuna({ ...base, diasParaVencer: 0 })).toBe('Antirrábica de Luna vence hoy')
    expect(textoAvisoVacuna({ ...base, diasParaVencer: -1 })).toBe('Antirrábica de Luna venció hace 1 día')
  })
})
