import { render, screen, fireEvent } from '@testing-library/react'
import SelectorBloques from './SelectorBloques'

const disponibilidad = {
  cerrado: false,
  total: 3,
  libres: 2,
  bloques: [
    { hora: '09:00', disponible: false, motivo: 'OCUPADO' },
    { hora: '09:30', disponible: true, motivo: '' },
    { hora: '10:00', disponible: true, motivo: '' },
  ],
}

describe('SelectorBloques', () => {
  it('pide elegir una fecha antes de mostrar horarios', () => {
    render(<SelectorBloques fecha="" onCambioHora={vi.fn()} />)
    expect(screen.getByText('Elige una fecha para ver los horarios disponibles.')).toBeInTheDocument()
  })

  it('deshabilita los bloques ocupados y permite elegir uno libre', () => {
    const onCambioHora = vi.fn()
    render(<SelectorBloques fecha="2099-01-05" disponibilidad={disponibilidad} hora="" onCambioHora={onCambioHora} />)

    expect(screen.getByText('Hora · 2 de 3 bloques libres')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: '09:00' })).toBeDisabled()
    fireEvent.click(screen.getByRole('radio', { name: '09:30' }))
    expect(onCambioHora).toHaveBeenCalledWith('09:30')
  })

  it('avisa cuando la clínica está cerrada ese día', () => {
    render(<SelectorBloques fecha="2099-01-04" disponibilidad={{ ...disponibilidad, cerrado: true }} onCambioHora={vi.fn()} />)
    expect(screen.getByText('La clínica no atiende ese día. Elige otra fecha.')).toBeInTheDocument()
  })
})
