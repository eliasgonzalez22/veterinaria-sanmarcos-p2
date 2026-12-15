
const CLAVE = 'sesionVeterinaria'

function leer() {
  try {
    const guardado = sessionStorage.getItem(CLAVE)
    return guardado ? JSON.parse(guardado) : null
  } catch {
    return null
  }
}

export function guardarSesion(respuestaLogin) {
  const sesion = {
    token: respuestaLogin.token,
    expiraEn: Date.now() + respuestaLogin.expiraEnSegundos * 1000,
    usuario: respuestaLogin.usuario,
  }
  sessionStorage.setItem(CLAVE, JSON.stringify(sesion))
  return sesion
}

export function limpiarSesion() {
  sessionStorage.removeItem(CLAVE)
  localStorage.removeItem('sesion')
}

function sesionVigente() {
  const sesion = leer()
  if (!sesion || !sesion.token) return null
  if (Date.now() >= sesion.expiraEn) {
    limpiarSesion()
    return null
  }
  return sesion
}

export function obtenerSesion() {
  const sesion = sesionVigente()
  return sesion ? sesion.usuario : null
}

export function obtenerToken() {
  const sesion = sesionVigente()
  return sesion ? sesion.token : null
}

export function obtenerExpiracion() {
  const sesion = sesionVigente()
  return sesion ? sesion.expiraEn : null
}

export function actualizarUsuarioEnSesion(usuario) {
  const sesion = sesionVigente()
  if (!sesion) return null
  const nueva = { ...sesion, usuario: usuario }
  sessionStorage.setItem(CLAVE, JSON.stringify(nueva))
  return usuario
}

export const MINUTOS_ANTES_DE_RENOVAR = 10
export const MINUTOS_INACTIVIDAD = 15

export function debeRenovar(expiraEn, ultimaActividad, ahora = Date.now()) {
  if (!expiraEn) return false
  const quedaPoco = expiraEn - ahora <= MINUTOS_ANTES_DE_RENOVAR * 60_000
  const estaActivo = ahora - ultimaActividad <= MINUTOS_INACTIVIDAD * 60_000
  return quedaPoco && estaActivo && expiraEn > ahora
}

