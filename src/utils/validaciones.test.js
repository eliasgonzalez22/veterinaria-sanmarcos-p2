import {
  validarEmail,
  validarClave,
  validarNombre,
  validarConfirmacion,
  validarDuracion,
  validarNombreCategoria,
  validarPeso,
  validarFechaHabil,
  validarVacuna,
  validarMotivo,
} from './validaciones'

describe('validaciones', () => {
  it('rechaza un correo vacío', () => {
    expect(validarEmail('')).toBe('El correo es obligatorio')
  })

  it('rechaza un correo sin arroba', () => {
    expect(validarEmail('anacorreo.cl')).toBe('Ingresa un correo válido')
  })

  it('acepta un correo válido', () => {
    expect(validarEmail('ana@correo.cl')).toBe('')
  })

  it('rechaza una contraseña corta', () => {
    expect(validarClave('123')).toBe('La contraseña debe tener al menos 6 caracteres')
  })

  it('acepta una contraseña de 6 caracteres', () => {
    expect(validarClave('123456')).toBe('')
  })

  it('rechaza un nombre vacío', () => {
    expect(validarNombre('   ')).toBe('El nombre es obligatorio')
  })

  it('rechaza contraseñas que no coinciden', () => {
    expect(validarConfirmacion('123456', '654321')).toBe('Las contraseñas no coinciden')
  })

  it('exige una duración entera de al menos 5 minutos', () => {
    expect(validarDuracion('')).toBe('La duración es obligatoria')
    expect(validarDuracion('3')).toBe('La duración mínima es 5 minutos')
    expect(validarDuracion('30')).toBe('')
  })

  it('valida el nombre de una categoría', () => {
    expect(validarNombreCategoria('  ')).toBe('El nombre es obligatorio')
    expect(validarNombreCategoria('Ab')).toBe('El nombre debe tener entre 3 y 40 caracteres')
    expect(validarNombreCategoria('Dermatología')).toBe('')
  })

  it('el peso es opcional pero debe ser positivo y realista', () => {
    expect(validarPeso('')).toBe('')
    expect(validarPeso('0')).toBe('El peso debe ser mayor que 0')
    expect(validarPeso('200')).toBe('El peso máximo es 150 kg')
    expect(validarPeso('12.5')).toBe('')
  })

  it('no permite agendar en domingo ni en fechas pasadas', () => {
    expect(validarFechaHabil('2020-01-06')).toBe('La fecha no puede ser anterior a hoy')
    expect(validarFechaHabil('2099-01-04')).toBe('La clínica no atiende los domingos')
    expect(validarFechaHabil('2099-01-05')).toBe('')
  })

  it('el vencimiento de la vacuna debe ser posterior a su aplicación', () => {
    const errores = validarVacuna({ nombre: 'Antirrábica', fechaAplicacion: '2026-01-10', fechaVencimiento: '2026-01-10' })
    expect(errores.fechaVencimiento).toBe('El vencimiento debe ser posterior a la aplicación')
    expect(validarVacuna({ nombre: '', fechaAplicacion: '', fechaVencimiento: '' }).nombre).toBe('El nombre de la vacuna es obligatorio')
    expect(validarMotivo('x'.repeat(256))).toBe('El motivo admite hasta 255 caracteres')
  })
})
