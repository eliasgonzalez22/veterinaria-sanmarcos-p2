import { Form } from 'react-bootstrap'
import MensajeCarga from '../atoms/MensajeCarga'

export default function SelectorBloques(props) {
  if (!props.fecha) {
    return <p className="text-muted small">Elige una fecha para ver los horarios disponibles.</p>
  }
  if (props.cargando) {
    return <MensajeCarga texto="Buscando horarios disponibles..." />
  }
  if (!props.disponibilidad) return null
  if (props.disponibilidad.cerrado) {
    return <p className="text-danger small">La clínica no atiende ese día. Elige otra fecha.</p>
  }

  return (
    <Form.Group className="mb-3">
      <fieldset>
        <legend className="form-label fs-6 mb-1">
          Hora · {props.disponibilidad.libres} de {props.disponibilidad.total} bloques libres
        </legend>
        <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Horarios disponibles">
          {props.disponibilidad.bloques.map((b) => (
            <button
              key={b.hora}
              type="button"
              role="radio"
              aria-checked={props.hora === b.hora}
              disabled={!b.disponible}
              title={b.disponible ? 'Disponible' : b.motivo === 'OCUPADO' ? 'Ocupado' : 'No disponible'}
              className={`btn btn-sm ${props.hora === b.hora ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => props.onCambioHora(b.hora)}
            >
              {b.hora}
            </button>
          ))}
        </div>
        {props.error && <div className="invalid-feedback d-block">{props.error}</div>}
      </fieldset>
    </Form.Group>
  )
}
