import { Badge } from 'react-bootstrap'
import Icono from './Icono'

const estados = {
  pendiente: { color: 'warning', texto: 'Pendiente', simbolo: '⏳' },
  confirmada: { color: 'success', texto: 'Confirmada', simbolo: '✅' },
  reprogramada: { color: 'info', texto: 'Reprogramada', simbolo: '🔄' },
  atendida: { color: 'secondary', texto: 'Atendida', simbolo: '🩺' },
  cancelada: { color: 'danger', texto: 'Cancelada', simbolo: '✖️' },
}

export default function EtiquetaEstadoCita(props) {
  const estado = estados[props.estado] || estados.pendiente

  return (
    <Badge bg={estado.color} text={['success', 'secondary', 'danger'].includes(estado.color) ? 'white' : 'dark'}>
      <Icono simbolo={estado.simbolo} /> {estado.texto}
    </Badge>
  )
}