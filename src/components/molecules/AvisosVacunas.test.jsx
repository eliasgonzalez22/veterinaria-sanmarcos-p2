import { render, screen } from '@testing-library/react'
import AvisosVacunas from './AvisosVacunas'

describe('AvisosVacunas', () => {
  it('no muestra nada sin vacunas por vencer', () => {
    const { container } = render(<AvisosVacunas vacunas={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('lista cada vacuna con su aviso', () => {
    render(<AvisosVacunas vacunas={[
      { id: 1, nombre: 'Antirrábica', mascotaNombre: 'Luna', diasParaVencer: 3, fechaVencimiento: '2026-12-17', estado: 'POR_VENCER' },
      { id: 2, nombre: 'Triple felina', mascotaNombre: 'Tom', diasParaVencer: -2, fechaVencimiento: '2026-12-12', estado: 'VENCIDA' },
    ]} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Antirrábica de Luna vence en 3 días')
    expect(screen.getByRole('alert')).toHaveTextContent('Triple felina de Tom venció hace 2 días')
  })
})
