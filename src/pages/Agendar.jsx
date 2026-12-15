import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Row, Col, Alert } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioSolicitudCita from '../components/organisms/FormularioSolicitudCita'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { useSesion } from '../context/SesionContext'
import { guardarSolicitudEnCurso } from '../services/citaService'
import { listarMascotas } from '../services/mascotaService'
import { obtenerDisponibilidad } from '../services/disponibilidadService'
import { obtenerMensajeError } from '../utils/mensajesError'

export default function Agendar() {
  const navigate = useNavigate()
  const params = useParams()
  const contexto = useServicios()
  const { sesion } = useSesion()
  const servicio = contexto.servicios.find((s) => s.id === Number(params.id))
  const [mascotas, setMascotas] = useState(null)
  const [disponibilidad, setDisponibilidad] = useState(null)
  const [cargandoBloques, setCargandoBloques] = useState(false)
  const [error, setError] = useState('')
  useTituloPagina('Agendar cita')

  useEffect(() => {
    if (!sesion) return undefined
    let vigente = true
    listarMascotas()
      .then((lista) => { if (vigente) setMascotas(lista) })
      .catch((e) => {
        if (vigente) {
          setError(obtenerMensajeError(e))
          setMascotas([])
        }
      })
    return () => { vigente = false }
  }, [sesion])

  function cargarBloques(fecha) {
    setCargandoBloques(true)
    setDisponibilidad(null)
    obtenerDisponibilidad(fecha)
      .then(setDisponibilidad)
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargandoBloques(false))
  }

  if (!sesion) {
    return (
      <PlantillaPublica>
        <Alert variant="warning">Para agendar una cita debes ingresar a tu cuenta.</Alert>
        <Boton onClick={() => navigate('/login')}>Ingresar</Boton>
      </PlantillaPublica>
    )
  }

  if (contexto.cargando || mascotas === null) {
    return (
      <PlantillaPublica>
        <MensajeCarga texto="Cargando servicio y mascotas..." />
      </PlantillaPublica>
    )
  }

  if (!servicio) {
    return (
      <PlantillaPublica>
        <h1 className="h3">Servicio no encontrado</h1>
        <Boton onClick={() => navigate('/servicios')}>Ir a servicios</Boton>
      </PlantillaPublica>
    )
  }

  function continuar(datos) {
    guardarSolicitudEnCurso({
      servicioId: servicio.id,
      servicioNombre: servicio.nombre,
      precio: servicio.precio,
      mascotaId: datos.mascotaId,
      mascota: datos.mascota,
      especie: datos.especie,
      motivo: datos.motivo,
      fecha: datos.fecha,
      hora: datos.hora,
      email: sesion.email,
      nombre: sesion.nombre,
    })
    navigate('/confirmacion')
  }

  return (
    <PlantillaPublica>
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
          {mascotas.length === 0 ? (
            <Alert variant="info">
              <h1 className="h5">Primero registra a tu mascota</h1>
              <p>Así su ficha y su historial clínico quedan guardados para cada atención.</p>
              <Boton onClick={() => navigate('/mis-mascotas?nueva=1')}>Registrar mascota</Boton>
            </Alert>
          ) : (
            <FormularioSolicitudCita
              servicio={servicio}
              mascotas={mascotas}
              disponibilidad={disponibilidad}
              cargandoBloques={cargandoBloques}
              onCambioFecha={cargarBloques}
              onEnviar={continuar}
            />
          )}
        </Col>
      </Row>
    </PlantillaPublica>
  )
}
