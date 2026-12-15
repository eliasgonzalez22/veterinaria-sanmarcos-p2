import { categoriaRequestDto, categoriaDesdeApi } from './categoria.dto'

describe('categoria.dto', () => {
  it('limpia el nombre y envía la descripción vacía como null', () => {
    expect(categoriaRequestDto({ nombre: '  Dermatología ', descripcion: '  ' })).toEqual({ nombre: 'Dermatología', descripcion: null })
  })

  it('agrega activo solo cuando se reactiva o desactiva', () => {
    expect(categoriaRequestDto({ nombre: 'Otros', descripcion: 'Varios' }, true)).toEqual({ nombre: 'Otros', descripcion: 'Varios', activo: true })
    expect(categoriaDesdeApi({ id: 1, nombre: 'Otros', descripcion: null, activo: true, cantidadServicios: 0 }).descripcion).toBe('')
  })
})
