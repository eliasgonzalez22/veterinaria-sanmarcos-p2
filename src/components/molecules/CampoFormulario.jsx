import { Form } from 'react-bootstrap'
import CampoTexto from '../atoms/CampoTexto'

export default function CampoFormulario(props) {
  return (
    <Form.Group className="mb-3" controlId={props.id}>
      <Form.Label>{props.etiqueta}</Form.Label>
      <CampoTexto
        type={props.tipo || 'text'}
        as={props.multilinea ? 'textarea' : undefined}
        rows={props.multilinea ? 3 : undefined}
        min={props.min}
        max={props.max}
        step={props.paso}
        placeholder={props.sugerencia}
        autoComplete={props.autocompletar}
        value={props.valor}
        onChange={(e) => props.onCambio(e.target.value)}
        isInvalid={!!props.error}
        aria-describedby={props.ayuda ? `${props.id}-ayuda` : undefined}
      />
      {props.ayuda && <Form.Text id={`${props.id}-ayuda`}>{props.ayuda}</Form.Text>}
      <Form.Control.Feedback type="invalid">{props.error}</Form.Control.Feedback>
    </Form.Group>
  )
}
