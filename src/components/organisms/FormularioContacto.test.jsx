import { render, screen, fireEvent } from '@testing-library/react'
import FormularioContacto, { enlaceCorreo } from './FormularioContacto'

describe('FormularioContacto', () => {
  it('muestra los errores de nombre, correo y mensaje', () => {
    const onEnviar = vi.fn()
    render(<FormularioContacto onEnviar={onEnviar} />)

    fireEvent.change(screen.getByLabelText('Teléfono (opcional)'), { target: { value: '123' } })
    fireEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(screen.getByText('El nombre es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('El correo es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('Escribe tu mensaje')).toBeInTheDocument()
    expect(screen.getByText('Ingresa un teléfono válido, por ejemplo +56 9 1234 5678')).toBeInTheDocument()
    expect(onEnviar).not.toHaveBeenCalled()
  })

  it('con datos válidos llama a onEnviar y arma el correo para la clínica', () => {
    const onEnviar = vi.fn()
    render(<FormularioContacto onEnviar={onEnviar} />)

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Camila Rojas' } })
    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'camila@correo.cl' } })
    fireEvent.change(screen.getByLabelText('Mensaje'), { target: { value: '¿Atienden conejos los sábados?' } })
    fireEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(onEnviar).toHaveBeenCalledTimes(1)
    expect(enlaceCorreo(onEnviar.mock.calls[0][0])).toMatch(/^mailto:contacto@sanmarcos\.cl\?subject=/)
  })
})
