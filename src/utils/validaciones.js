export function validarEmail(email) {
  if (!email) return 'El correo es obligatorio'
  const partes = email.split('@')
  if (partes.length !== 2 || partes[0] === '' || !partes[1].includes('.')) {
    return 'Ingresa un correo válido'
  }
  return ''
}

export function validarClave(clave) {
  if (!clave) return 'La contraseña es obligatoria'
  if (clave.length < 6) return 'La contraseña debe tener al menos 6 caracteres'
  return ''
}

export function validarNombre(nombre) {
  if (!nombre.trim()) return 'El nombre es obligatorio'
  if (nombre.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres'
  return ''
}

export function validarConfirmacion(clave, confirmacion) {
  if (!confirmacion) return 'Debes repetir la contraseña'
  if (clave !== confirmacion) return 'Las contraseñas no coinciden'
  return ''
}

export function fechaHoy() {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
}

export function validarMascota(nombre) {
  if (!nombre.trim()) return 'Ingresa el nombre de tu mascota'
  return ''
}

export function validarFecha(fecha) {
  if (!fecha) return 'Elige una fecha'
  if (fecha < fechaHoy()) return 'La fecha no puede ser anterior a hoy'
  return ''
}

export function validarHora(hora) {
  if (!hora) return 'Elige una hora'
  if (hora < '09:00' || hora > '18:00') return 'Atendemos entre 09:00 y 18:00'
  return ''
}

export function validarObligatorio(valor, nombreCampo) {
  if (!String(valor).trim()) return `${nombreCampo} es obligatorio`
  return ''
}

export function validarDuracion(minutos) {
  if (minutos === '') return 'La duración es obligatoria'
  if (!Number.isInteger(Number(minutos)) || Number(minutos) < 5) return 'La duración mínima es 5 minutos'
  return ''
}

export function validarPrecio(precio) {
  if (precio === '') return 'El precio es obligatorio'
  if (isNaN(Number(precio)) || Number(precio) <= 0) return 'El precio debe ser un número mayor a 0'
  return ''
}

export function validarNombreCategoria(nombre) {
  const limpio = (nombre || '').trim()
  if (!limpio) return 'El nombre es obligatorio'
  if (limpio.length < 3 || limpio.length > 40) return 'El nombre debe tener entre 3 y 40 caracteres'
  return ''
}

export function validarMotivo(motivo) {
  if ((motivo || '').trim().length > 255) return 'El motivo admite hasta 255 caracteres'
  return ''
}

export function esDomingo(fecha) {
  return new Date(`${fecha}T12:00:00`).getDay() === 0
}

export function validarFechaHabil(fecha) {
  const error = validarFecha(fecha)
  if (error) return error
  if (esDomingo(fecha)) return 'La clínica no atiende los domingos'
  return ''
}

export function validarPeso(peso) {
  if (peso === '' || peso === null || peso === undefined) return ''
  const numero = Number(peso)
  if (Number.isNaN(numero) || numero <= 0) return 'El peso debe ser mayor que 0'
  if (numero > 150) return 'El peso máximo es 150 kg'
  return ''
}

export function validarFechaNacimiento(fecha) {
  if (!fecha) return ''
  if (fecha > fechaHoy()) return 'La fecha de nacimiento no puede ser futura'
  return ''
}

export function validarVacuna(vacuna) {
  const errores = {
    nombre: validarObligatorio(vacuna.nombre, 'El nombre de la vacuna'),
    fechaAplicacion: '',
    fechaVencimiento: '',
  }
  if (!vacuna.fechaAplicacion) errores.fechaAplicacion = 'Indica la fecha de aplicación'
  else if (vacuna.fechaAplicacion > fechaHoy()) errores.fechaAplicacion = 'La fecha de aplicación no puede ser futura'
  if (!vacuna.fechaVencimiento) errores.fechaVencimiento = 'Indica la fecha de vencimiento'
  else if (vacuna.fechaAplicacion && vacuna.fechaVencimiento <= vacuna.fechaAplicacion) {
    errores.fechaVencimiento = 'El vencimiento debe ser posterior a la aplicación'
  }
  return errores
}

export function validarMensajeContacto(mensaje) {
  const largo = (mensaje || '').trim().length
  if (largo === 0) return 'Escribe tu mensaje'
  if (largo < 10) return 'El mensaje debe tener al menos 10 caracteres'
  if (largo > 500) return 'El mensaje admite hasta 500 caracteres'
  return ''
}

export function validarTelefono(telefono) {
  const limpio = (telefono || '').replace(/[\s-]/g, '')
  if (!limpio) return ''
  if (!/^(\+?56)?9\d{8}$/.test(limpio)) return 'Ingresa un teléfono válido, por ejemplo +56 9 1234 5678'
  return ''
}

