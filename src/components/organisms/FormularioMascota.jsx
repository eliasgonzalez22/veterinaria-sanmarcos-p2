import { useState } from 'react'
import { Form, Row, Col } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Selector from '../atoms/Selector'
import Boton from '../atoms/Boton'
import { ESPECIES, SEXOS } from '../../dto/mascota.dto'
import { fechaHoy, validarMascota, validarPeso, validarFechaNacimiento } from '../../utils/validaciones'

export default function FormularioMascota(props) {
  const inicial = props.inicial || {}
  const [datos, setDatos] = useState({
    duenoId: inicial.duenoId ? String(inicial.duenoId) : '',
    nombre: inicial.nombre || '',
    especie: inicial.especie || ESPECIES[0],
    raza: inicial.raza || '',
    sexo: inicial.sexo || '',
    fechaNacimiento: inicial.fechaNacimiento || '',
    pesoKg: inicial.pesoKg === undefined || inicial.pesoKg === null ? '' : String(inicial.pesoKg),
    observaciones: inicial.observaciones || '',
  })
  const [errores, setErrores] = useState({})

  function cambiar(campo, valor) {
    setDatos({ ...datos, [campo]: valor })
  }

  function enviar(evento) {
    evento.preventDefault()
    const nuevos = {
      duenoId: props.duenos && !inicial.id && !datos.duenoId ? 'Elige el dueño de la mascota' : '',
      nombre: validarMascota(datos.nombre),
      pesoKg: validarPeso(datos.pesoKg),
      fechaNacimiento: validarFechaNacimiento(datos.fechaNacimiento),
      observaciones: datos.observaciones.length > 255 ? 'Las observaciones admiten hasta 255 caracteres' : '',
    }
    setErrores(nuevos)
    if (Object.values(nuevos).every((e) => !e)) {
      props.onEnviar(datos)
    }
  }

  return (
    <Form onSubmit={enviar} noValidate>
      {props.duenos && !inicial.id && (
        <Form.Group className="mb-3" controlId="mascota-dueno">
          <Form.Label>Dueño</Form.Label>
          <Selector
            opcionVacia="Selecciona un dueño"
            opciones={props.duenos.map((d) => ({ valor: String(d.id), texto: `${d.nombre} (${d.email})` }))}
            value={datos.duenoId}
            onChange={(e) => cambiar('duenoId', e.target.value)}
            isInvalid={Boolean(errores.duenoId)}
          />
          <Form.Control.Feedback type="invalid">{errores.duenoId}</Form.Control.Feedback>
        </Form.Group>
      )}
      <CampoFormulario id="mascota-nombre" etiqueta="Nombre" valor={datos.nombre}
        onCambio={(v) => cambiar('nombre', v)} error={errores.nombre} autocompletar="off" />
      <Row>
        <Col sm={6}>
          <Form.Group className="mb-3" controlId="mascota-especie">
            <Form.Label>Especie</Form.Label>
            <Selector opciones={ESPECIES} value={datos.especie} onChange={(e) => cambiar('especie', e.target.value)} />
          </Form.Group>
        </Col>
        <Col sm={6}>
          <Form.Group className="mb-3" controlId="mascota-sexo">
            <Form.Label>Sexo</Form.Label>
            <Selector opcionVacia="Sin indicar" opciones={SEXOS} value={datos.sexo}
              onChange={(e) => cambiar('sexo', e.target.value)} />
          </Form.Group>
        </Col>
      </Row>
      <CampoFormulario id="mascota-raza" etiqueta="Raza (opcional)" valor={datos.raza}
        onCambio={(v) => cambiar('raza', v)} sugerencia="Ej.: Quiltro, Labrador" />
      <Row>
        <Col sm={6}>
          <CampoFormulario id="mascota-nacimiento" etiqueta="Fecha de nacimiento" tipo="date" max={fechaHoy()}
            valor={datos.fechaNacimiento} onCambio={(v) => cambiar('fechaNacimiento', v)} error={errores.fechaNacimiento} />
        </Col>
        <Col sm={6}>
          <CampoFormulario id="mascota-peso" etiqueta="Peso (kg)" tipo="number" min="0" paso="0.1"
            valor={datos.pesoKg} onCambio={(v) => cambiar('pesoKg', v)} error={errores.pesoKg} />
        </Col>
      </Row>
      <CampoFormulario id="mascota-obs" etiqueta="Observaciones (alergias, cuidados)" multilinea
        valor={datos.observaciones} onCambio={(v) => cambiar('observaciones', v)} error={errores.observaciones} />
      <div className="d-flex gap-2">
        <Boton tipo="submit" disabled={props.enviando}>{props.enviando ? 'Guardando...' : 'Guardar'}</Boton>
        <Boton variante="outline-secondary" onClick={props.onCancelar}>Cancelar</Boton>
      </div>
    </Form>
  )
}
