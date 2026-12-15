import { Card } from 'react-bootstrap'

export default function Indicador(props) {
  return (
    <Card className={`h-100 shadow-sm text-center${props.alerta ? ' border-danger' : ''}`}>
      <Card.Body>
        <p className={`display-6 fw-bold mb-0${props.alerta ? ' text-danger' : ''}`}>{props.valor}</p>
        <p className="text-muted mb-0">{props.titulo}</p>
      </Card.Body>
    </Card>
  )
}
