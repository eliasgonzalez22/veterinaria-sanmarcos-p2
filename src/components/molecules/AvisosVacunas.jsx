import { Alert } from 'react-bootstrap'
import { textoAvisoVacuna } from '../../dto/historial.dto'

export default function AvisosVacunas(props) {
  if (!props.vacunas || props.vacunas.length === 0) return null
  const vencidas = props.vacunas.filter((v) => v.estado === 'VENCIDA')
  return (
    <Alert variant={vencidas.length > 0 ? 'danger' : 'warning'} role="alert">
      <h2 className="h6">Aviso de vacunas</h2>
      <ul className="mb-0">
        {props.vacunas.map((v) => (
          <li key={v.id}>{textoAvisoVacuna(v)} ({v.fechaVencimiento})</li>
        ))}
      </ul>
    </Alert>
  )
}
