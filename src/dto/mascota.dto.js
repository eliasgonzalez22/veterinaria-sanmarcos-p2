export const ESPECIES = ['Perro', 'Gato', 'Ave', 'Conejo', 'Otra']
export const SEXOS = [
  { valor: 'HEMBRA', texto: 'Hembra' },
  { valor: 'MACHO', texto: 'Macho' },
]

export function calcularEdad(fechaNacimiento, hoy = new Date()) {
  if (!fechaNacimiento) return ''
  const nacimiento = new Date(`${fechaNacimiento}T00:00:00`)
  let meses = (hoy.getFullYear() - nacimiento.getFullYear()) * 12 + (hoy.getMonth() - nacimiento.getMonth())
  if (hoy.getDate() < nacimiento.getDate()) meses -= 1
  if (meses < 0) return ''
  if (meses < 12) return meses === 1 ? '1 mes' : `${meses} meses`
  const anios = Math.floor(meses / 12)
  return anios === 1 ? '1 año' : `${anios} años`
}

export function mascotaDesdeApi(dto) {
  return {
    id: dto.id,
    duenoId: dto.duenoId,
    duenoNombre: dto.duenoNombre,
    duenoEmail: dto.duenoEmail,
    nombre: dto.nombre,
    especie: dto.especie,
    raza: dto.raza || '',
    sexo: dto.sexo || '',
    fechaNacimiento: dto.fechaNacimiento || '',
    edad: calcularEdad(dto.fechaNacimiento),
    pesoKg: dto.pesoKg ?? '',
    observaciones: dto.observaciones || '',
    activo: dto.activo,
    fechaRegistro: dto.fechaRegistro ? dto.fechaRegistro.slice(0, 10) : '',
  }
}

function textoOpcional(valor) {
  const limpio = (valor || '').trim()
  return limpio || null
}

export function mascotaRequestDto(formulario, duenoId) {
  const dto = {
    nombre: formulario.nombre.trim(),
    especie: formulario.especie,
    raza: textoOpcional(formulario.raza),
    sexo: formulario.sexo || null,
    fechaNacimiento: formulario.fechaNacimiento || null,
    pesoKg: formulario.pesoKg === '' || formulario.pesoKg === null ? null : Number(formulario.pesoKg),
    observaciones: textoOpcional(formulario.observaciones),
  }
  if (duenoId) dto.duenoId = Number(duenoId)
  return dto
}
