export function categoriaDesdeApi(dto) {
  return {
    id: dto.id,
    nombre: dto.nombre,
    descripcion: dto.descripcion || '',
    activo: dto.activo,
    cantidadServicios: dto.cantidadServicios,
  }
}

export function categoriaRequestDto(formulario, activo) {
  const descripcion = (formulario.descripcion || '').trim()
  const dto = {
    nombre: formulario.nombre.trim(),
    descripcion: descripcion || null,
  }
  if (activo !== undefined) dto.activo = activo
  return dto
}
