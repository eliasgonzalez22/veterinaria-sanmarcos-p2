import { useState } from 'react'
import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import SelectorBloques from '../molecules/SelectorBloques'
import Boton from '../atoms/Boton'
import Selector from '../atoms/Selector'
import { formatearPrecio } from '../../utils/precios'
import { fechaHoy, validarFechaHabil, validarMotivo } from '../../utils/validaciones'

export default function FormularioSolicitudCita(props) {
  const servicio = props.servicio
  const [mascotaId, setMascotaId] = useState(props.mascotas.length === 1 ? String(props.mascotas[0].id) : '')
  const [motivo, setMotivo] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [errores, setErrores] = useState({})

  function cambiarFecha(valor) {
    setFecha(valor)
    setHora('')
    const error = validarFechaHabil(valor)
    setErrores({ ...errores, fecha: error })
    if (!error) props.onCambioFecha(valor)
  }

  function enviar(evento) {
    evento.preventDefault()
    const nuevos = {
      mascota: mascotaId ? '' : 'Elige la mascota que se atenderá',
      motivo: validarMotivo(motivo),
      fecha: validarFechaHabil(fecha),
      hora: hora ? '' : 'Elige un horario disponible',
    }
    setErrores(nuevos)
    if (Object.values(nuevos).every((e) => !e)) {
      const mascota = props.mascotas.find((m) => String(m.id) === mascotaId)
      props.onEnviar({ mascotaId: mascota.id, mascota: mascota.nombre, especie: mascota.especie, motivo, fecha, hora })
    }
  }

  return (
    <Form onSubmit={enviar} noValidate className="card card-body shadow-sm">
      <h1 className="h4">Agendar: {servicio.nombre}</h1>
      <p className="text-muted">
        {servicio.duracion} · {formatearPrecio(servicio.precio)}
      </p>
      <Form.Group className="mb-3" controlId="cita-mascota">
        <Form.Label>Mascota</Form.Label>
        <Selector
          opcionVacia="Selecciona tu mascota"
          opciones={props.mascotas.map((m) => ({ valor: String(m.id), texto: `${m.nombre} (${m.especie})` }))}
          value={mascotaId}
          onChange={(e) => setMascotaId(e.target.value)}
          isInvalid={Boolean(errores.mascota)}
        />
        <Form.Control.Feedback type="invalid">{errores.mascota}</Form.Control.Feedback>
      </Form.Group>
      <CampoFormulario
        id="cita-motivo"
        etiqueta="Motivo de la consulta (opcional)"
        multilinea
        sugerencia="Ej.: control anual, cojea de la pata trasera"
        valor={motivo}
        onCambio={setMotivo}
        error={errores.motivo}
      />
      <CampoFormulario
        id="cita-fecha"
        etiqueta="Fecha"
        tipo="date"
        min={fechaHoy()}
        valor={fecha}
        onCambio={cambiarFecha}
        error={errores.fecha}
        ayuda="Atendemos de lunes a sábado, de 09:00 a 19:00."
      />
      <SelectorBloques
        fecha={errores.fecha ? '' : fecha}
        cargando={props.cargandoBloques}
        disponibilidad={props.disponibilidad}
        hora={hora}
        onCambioHora={setHora}
        error={errores.hora}
      />
      <Boton tipo="submit">Continuar</Boton>
    </Form>
  )
}
