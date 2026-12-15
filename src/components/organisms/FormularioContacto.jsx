import { useState } from 'react'
import { Alert, Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Selector from '../atoms/Selector'
import Boton from '../atoms/Boton'
import { validarNombre, validarEmail, validarMensajeContacto, validarTelefono } from '../../utils/validaciones'

export const ASUNTOS = ['Consulta general', 'Horarios y disponibilidad', 'Urgencias', 'Sugerencias']
export const CORREO_CLINICA = 'contacto@sanmarcos.cl'

export function enlaceCorreo(datos) {
  const asunto = encodeURIComponent(`[Web] ${datos.asunto}`)
  const cuerpo = encodeURIComponent(`${datos.mensaje}\n\n${datos.nombre} · ${datos.email}${datos.telefono ? ` · ${datos.telefono}` : ''}`)
  return `mailto:${CORREO_CLINICA}?subject=${asunto}&body=${cuerpo}`
}

export default function FormularioContacto(props) {
  const [datos, setDatos] = useState({ nombre: '', email: '', telefono: '', asunto: ASUNTOS[0], mensaje: '' })
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)
  const cambiar = (campo, valor) => setDatos({ ...datos, [campo]: valor })

  function enviar(evento) {
    evento.preventDefault()
    const nuevos = {
      nombre: validarNombre(datos.nombre),
      email: validarEmail(datos.email),
      telefono: validarTelefono(datos.telefono),
      mensaje: validarMensajeContacto(datos.mensaje),
    }
    setErrores(nuevos)
    if (Object.values(nuevos).every((e) => !e)) {
      setEnviado(true)
      props.onEnviar(datos)
    }
  }

  return (
    <Form onSubmit={enviar} noValidate className="card card-body shadow-sm">
      <h2 className="h4">Escríbenos</h2>
      {enviado && (
        <Alert variant="success">Abrimos tu correo con el mensaje listo para enviar a {CORREO_CLINICA}.</Alert>
      )}
      <CampoFormulario id="contacto-nombre" etiqueta="Nombre" valor={datos.nombre} autocompletar="name"
        onCambio={(v) => cambiar('nombre', v)} error={errores.nombre} />
      <CampoFormulario id="contacto-email" etiqueta="Correo" tipo="email" valor={datos.email} autocompletar="email"
        onCambio={(v) => cambiar('email', v)} error={errores.email} />
      <CampoFormulario id="contacto-telefono" etiqueta="Teléfono (opcional)" tipo="tel" valor={datos.telefono}
        autocompletar="tel" sugerencia="+56 9 1234 5678" onCambio={(v) => cambiar('telefono', v)} error={errores.telefono} />
      <Form.Group className="mb-3" controlId="contacto-asunto">
        <Form.Label>Asunto</Form.Label>
        <Selector opciones={ASUNTOS} value={datos.asunto} onChange={(e) => cambiar('asunto', e.target.value)} />
      </Form.Group>
      <CampoFormulario id="contacto-mensaje" etiqueta="Mensaje" multilinea valor={datos.mensaje}
        onCambio={(v) => cambiar('mensaje', v)} error={errores.mensaje} ayuda="Entre 10 y 500 caracteres." />
      <Boton tipo="submit">Enviar mensaje</Boton>
    </Form>
  )
}
