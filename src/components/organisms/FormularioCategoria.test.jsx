import { render, screen, fireEvent } from '@testing-library/react'
import FormularioCategoria from './FormularioCategoria'

describe('FormularioCategoria', () => {
  it('valida el largo del nombre y luego envía', () => {
    const onEnviar = vi.fn()
    render(<FormularioCategoria onEnviar={onEnviar} onCancelar={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ab' } })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(screen.getByText('El nombre debe tener entre 3 y 40 caracteres')).toBeInTheDocument()
    expect(onEnviar).not.toHaveBeenCalled()

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Dermatología' } })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(onEnviar).toHaveBeenCalledWith({ nombre: 'Dermatología', descripcion: '' })
  })
})
