import { Spinner } from 'react-bootstrap'

export default function MensajeCarga(props) {
  return (
    <p role="status">
      <Spinner animation="border" size="sm" className="me-2" />
      {props.texto || 'Cargando...'}
    </p>
  )
}
