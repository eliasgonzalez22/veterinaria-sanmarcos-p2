import { filtrarPacientes } from './AdminPacientes'

describe('filtrarPacientes', () => {
  const mascotas = [
    { id: 1, nombre: 'Luna', especie: 'Perro', raza: 'Quiltro', duenoNombre: 'Ana Duena', duenoEmail: 'dueno@sanmarcos.cl' },
    { id: 2, nombre: 'Tom', especie: 'Gato', raza: '', duenoNombre: 'Pedro Pérez', duenoEmail: 'pedro@correo.cl' },
  ]

  it('busca por nombre de mascota o por dueño, sin distinguir mayúsculas', () => {
    expect(filtrarPacientes(mascotas, 'luna').map((m) => m.id)).toEqual([1])
    expect(filtrarPacientes(mascotas, 'PEDRO').map((m) => m.id)).toEqual([2])
    expect(filtrarPacientes(mascotas, '  ')).toHaveLength(2)
  })
})
