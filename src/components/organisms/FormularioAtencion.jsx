import { useState } from 'react'
import { Form, Row, Col } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Selector from '../atoms/Selector'
import Boton from '../atoms/Boton'
import { CamposVacuna, VACUNA_VACIA } from './FormularioVacuna'
import { fechaHoy, validarPeso, validarVacuna, validarObligatorio } from '../../utils/validaciones'

export default function FormularioAtencion(props) {
  const [datos, setDatos] = useState({
    citaId: props.citaInicial ? String(props.citaInicial) : '',
    diagnostico: '',
    tratamiento: '',
    medicamentos: '',
    pesoKg: '',
    proximoControl: '',
  })
  const [conVacuna, setConVacuna] = useState(false)
  const [vacuna, setVacuna] = useState({ ...VACUNA_VACIA, fechaAplicacion: fechaHoy() })
  const [errores, setErrores] = useState({})
  const [erroresVacuna, setErroresVacuna] = useState({})

  const cambiar = (campo, valor) => setDatos({ ...datos, [campo]: valor })

  function enviar(evento) {
    evento.preventDefault()
    const nuevos = {
      diagnostico: validarObligatorio(datos.diagnostico, 'El diagnóstico'),
      pesoKg: validarPeso(datos.pesoKg),
      proximoControl: datos.proximoControl && datos.proximoControl < fechaHoy() ? 'El próximo control no puede ser una fecha pasada' : '',
    }
    const nuevosVacuna = conVacuna ? validarVacuna(vacuna) : {}
    setErrores(nuevos)
    setErroresVacuna(nuevosVacuna)
    const sinErrores = [...Object.values(nuevos), ...Object.values(nuevosVacuna)].every((e) => !e)
    if (sinErrores) props.onEnviar({ ...datos, vacuna: conVacuna ? vacuna : null })
  }

  return (
    <Form onSubmit={enviar} noValidate>
      <Form.Group className="mb-3" controlId="atencion-cita">
        <Form.Label>Cita atendida</Form.Label>
        <Selector
          opcionVacia="Atención sin cita"
          opciones={props.citas.map((c) => ({ valor: String(c.id), texto: `${c.fecha} ${c.hora} · ${c.servicioNombre}` }))}
          value={datos.citaId}
          onChange={(e) => cambiar('citaId', e.target.value)}
        />
        <Form.Text>Al guardar, la cita queda en estado Atendida.</Form.Text>
      </Form.Group>
      <CampoFormulario id="atencion-diagnostico" etiqueta="Diagnóstico" multilinea valor={datos.diagnostico}
        onCambio={(v) => cambiar('diagnostico', v)} error={errores.diagnostico} />
      <CampoFormulario id="atencion-tratamiento" etiqueta="Tratamiento (opcional)" multilinea valor={datos.tratamiento}
        onCambio={(v) => cambiar('tratamiento', v)} />
      <CampoFormulario id="atencion-medicamentos" etiqueta="Medicamentos (opcional)" valor={datos.medicamentos}
        onCambio={(v) => cambiar('medicamentos', v)} sugerencia="Ej.: Otomax 5 gotas cada 12 h por 7 días" />
      <Row>
        <Col sm={6}>
          <CampoFormulario id="atencion-peso" etiqueta="Peso (kg)" tipo="number" min="0" paso="0.1" valor={datos.pesoKg}
            onCambio={(v) => cambiar('pesoKg', v)} error={errores.pesoKg} />
        </Col>
        <Col sm={6}>
          <CampoFormulario id="atencion-control" etiqueta="Próximo control" tipo="date" min={fechaHoy()}
            valor={datos.proximoControl} onCambio={(v) => cambiar('proximoControl', v)} error={errores.proximoControl} />
        </Col>
      </Row>
      <Form.Check
        type="switch"
        id="atencion-con-vacuna"
        label="Se aplicó una vacuna en esta atención"
        checked={conVacuna}
        onChange={(e) => setConVacuna(e.target.checked)}
        className="mb-3"
      />
      {conVacuna && (
        <fieldset className="border rounded p-3 mb-3">
          <legend className="fs-6 w-auto px-1">Vacuna aplicada</legend>
          <CamposVacuna prefijo="atencion-vacuna" datos={vacuna} errores={erroresVacuna} onCambio={setVacuna} />
        </fieldset>
      )}
      <div className="d-flex gap-2">
        <Boton tipo="submit" disabled={props.enviando}>{props.enviando ? 'Guardando...' : 'Registrar atención'}</Boton>
        <Boton variante="outline-secondary" onClick={props.onCancelar}>Cancelar</Boton>
      </div>
    </Form>
  )
}
