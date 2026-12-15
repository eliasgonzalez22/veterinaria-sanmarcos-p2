import { formatearDuracion, servicioDesdeApi, servicioRequestDto } from './servicio.dto'

describe('servicio.dto', () => {
  it('formatea la duración en minutos u horas', () => {
    expect(formatearDuracion(30)).toBe('30 min')
    expect(formatearDuracion(120)).toBe('120 min')
    expect(formatearDuracion(1440)).toBe('24 h')
  })

  it('adapta la respuesta de la API al formato de la vista', () => {
    const servicio = servicioDesdeApi({ id: 31, codigo: 'OT004', categoria: 'Otros', nombre: 'Hospitalización', especie: 'Perro / Gato', duracion: 1440, precio: 30000, obs: null, activo: true })
    expect(servicio.duracion).toBe('24 h')
    expect(servicio.duracionMinutos).toBe(1440)
    expect(servicio.obs).toBe('')
  })

  it('arma el request con tipos numéricos, la categoría por id y el código en mayúsculas', () => {
    const dto = servicioRequestDto({
      codigo: ' ot010 ', categoriaId: '6', nombre: ' Baño medicado ', especie: 'Perro',
      duracionMinutos: '40', precio: '12000', obs: '  ',
    })
    expect(dto).toEqual({
      codigo: 'OT010', categoriaId: 6, nombre: 'Baño medicado', especie: 'Perro',
      duracion: 40, precio: 12000, obs: null,
    })
  })
})
