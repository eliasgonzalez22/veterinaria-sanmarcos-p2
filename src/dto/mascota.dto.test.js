import { calcularEdad, mascotaRequestDto } from './mascota.dto'

describe('mascota.dto', () => {
  it('calcula la edad en meses o años', () => {
    const hoy = new Date('2026-12-14T12:00:00')
    expect(calcularEdad('2026-09-01', hoy)).toBe('3 meses')
    expect(calcularEdad('2025-11-14', hoy)).toBe('1 año')
    expect(calcularEdad('2022-03-15', hoy)).toBe('4 años')
    expect(calcularEdad('', hoy)).toBe('')
  })

  it('arma el request con tipos correctos y opcionales en null', () => {
    const dto = mascotaRequestDto({
      nombre: ' Luna ', especie: 'Perro', raza: ' ', sexo: '', fechaNacimiento: '', pesoKg: '12.5', observaciones: '',
    })
    expect(dto).toEqual({
      nombre: 'Luna', especie: 'Perro', raza: null, sexo: null, fechaNacimiento: null, pesoKg: 12.5, observaciones: null,
    })
  })

  it('agrega el dueño solo cuando el personal crea la ficha', () => {
    expect(mascotaRequestDto({ nombre: 'Tom', especie: 'Gato', pesoKg: '' }, '3')).toMatchObject({ duenoId: 3, pesoKg: null })
  })
})
