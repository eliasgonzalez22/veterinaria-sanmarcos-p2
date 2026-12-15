export function formatearDuracion(minutos) {
  if (minutos >= 1440 && minutos % 60 === 0) return `${minutos / 60} h`
  return `${minutos} min`
}

export function servicioDesdeApi(dto) {
  return {
    id: dto.id,
    codigo: dto.codigo,
    categoriaId: dto.categoriaId,
    categoria: dto.categoria,
    nombre: dto.nombre,
    especie: dto.especie,
    duracionMinutos: dto.duracion,
    duracion: formatearDuracion(dto.duracion),
    precio: dto.precio,
    obs: dto.obs || '',
    activo: dto.activo,
  }
}

export function servicioRequestDto(formulario) {
  const obs = (formulario.obs || '').trim()
  return {
    codigo: formulario.codigo.trim().toUpperCase(),
    categoriaId: Number(formulario.categoriaId),
    nombre: formulario.nombre.trim(),
    especie: formulario.especie.trim(),
    duracion: Number(formulario.duracionMinutos),
    precio: Number(formulario.precio),
    obs: obs || null,
  }
}
