import { render, screen } from '@testing-library/react'
import ComprobanteCita from './ComprobanteCita'

describe('ComprobanteCita', () => {
  it('muestra el número de comprobante, la mascota, el servicio, el valor y el estado', () => {
    render(<ComprobanteCita cita={{
      comprobante: 'VSM-000007', creadaEl: '2026-12-14 10:00', nombre: 'Ana', email: 'dueno@sanmarcos.cl',
      mascota: 'Luna', especie: 'Perro', servicioNombre: 'Consulta general', duracion: 30, fecha: '2026-12-20',
      hora: '10:30', motivo: 'Control', precio: 15000, estado: 'confirmada', observacion: '',
    }} />)

    expect(screen.getByRole('heading', { name: 'Comprobante de cita' })).toBeInTheDocument()
    expect(screen.getByText('VSM-000007')).toBeInTheDocument()
    expect(screen.getByText('Luna (Perro)')).toBeInTheDocument()
    expect(screen.getByText('2026-12-20 a las 10:30')).toBeInTheDocument()
    expect(screen.getByText(/15\.000/)).toBeInTheDocument()
  })
})
