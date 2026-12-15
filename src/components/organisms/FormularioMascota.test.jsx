import { render, screen, fireEvent } from '@testing-library/react'
import FormularioMascota from './FormularioMascota'

describe('FormularioMascota', () => {
  it('exige el nombre y valida el peso antes de enviar', () => {
    const onEnviar = vi.fn()
    render(<FormularioMascota onEnviar={onEnviar} onCancelar={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('Peso (kg)'), { target: { value: '0' } })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }))

    expect(screen.getByText('Ingresa el nombre de tu mascota')).toBeInTheDocument()
    expect(screen.getByText('El peso debe ser mayor que 0')).toBeInTheDocument()
    expect(onEnviar).not.toHaveBeenCalled()
  })

  it('envía los datos completos cuando son válidos', () => {
    const onEnviar = vi.fn()
    render(<FormularioMascota onEnviar={onEnviar} onCancelar={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Luna' } })
    fireEvent.change(screen.getByLabelText('Especie'), { target: { value: 'Gato' } })
    fireEvent.change(screen.getByLabelText('Peso (kg)'), { target: { value: '4.2' } })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }))

    expect(onEnviar).toHaveBeenCalledWith(expect.objectContaining({ nombre: 'Luna', especie: 'Gato', pesoKg: '4.2' }))
  })

  it('cuando el personal crea la ficha, exige elegir el dueño', () => {
    const onEnviar = vi.fn()
    const duenos = [{ id: 3, nombre: 'Ana', email: 'dueno@sanmarcos.cl' }]
    render(<FormularioMascota duenos={duenos} onEnviar={onEnviar} onCancelar={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Luna' } })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }))

    expect(screen.getByText('Elige el dueño de la mascota')).toBeInTheDocument()
    expect(onEnviar).not.toHaveBeenCalled()
  })
})
