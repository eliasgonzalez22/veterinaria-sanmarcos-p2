import { useState } from 'react'
import { Form, Row, Col } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import { fechaHoy, validarVacuna } from '../../utils/validaciones'

export const VACUNA_VACIA = { nombre: '', fechaAplicacion: '', fechaVencimiento: '', lote: '' }

export function CamposVacuna(props) {
  const datos = props.datos
  const cambiar = (campo, valor) => props.onCambio({ ...datos, [campo]: valor })
  return (
    <>
      <CampoFormulario id={`${props.prefijo}-nombre`} etiqueta="Vacuna" valor={datos.nombre}
        onCambio={(v) => cambiar('nombre', v)} error={props.errores.nombre} sugerencia="Ej.: Antirrábica" />
      <Row>
        <Col sm={6}>
          <CampoFormulario id={`${props.prefijo}-aplicacion`} etiqueta="Fecha de aplicación" tipo="date" max={fechaHoy()}
            valor={datos.fechaAplicacion} onCambio={(v) => cambiar('fechaAplicacion', v)} error={props.errores.fechaAplicacion} />
        </Col>
        <Col sm={6}>
          <CampoFormulario id={`${props.prefijo}-vencimiento`} etiqueta="Vence el" tipo="date"
            valor={datos.fechaVencimiento} onCambio={(v) => cambiar('fechaVencimiento', v)} error={props.errores.fechaVencimiento} />
        </Col>
      </Row>
      <CampoFormulario id={`${props.prefijo}-lote`} etiqueta="Lote (opcional)" valor={datos.lote}
        onCambio={(v) => cambiar('lote', v)} />
    </>
  )
}

export default function FormularioVacuna(props) {
  const [datos, setDatos] = useState({ ...VACUNA_VACIA, fechaAplicacion: fechaHoy() })
  const [errores, setErrores] = useState({})

  function enviar(evento) {
    evento.preventDefault()
    const nuevos = validarVacuna(datos)
    setErrores(nuevos)
    if (Object.values(nuevos).every((e) => !e)) props.onEnviar(datos)
  }

  return (
    <Form onSubmit={enviar} noValidate>
      <CamposVacuna prefijo="vacuna" datos={datos} errores={errores} onCambio={setDatos} />
      <div className="d-flex gap-2">
        <Boton tipo="submit" disabled={props.enviando}>{props.enviando ? 'Guardando...' : 'Registrar vacuna'}</Boton>
        <Boton variante="outline-secondary" onClick={props.onCancelar}>Cancelar</Boton>
      </div>
    </Form>
  )
}
