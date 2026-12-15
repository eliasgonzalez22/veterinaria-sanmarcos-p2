import { useNavigate, useParams } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import Boton from '../components/atoms/Boton'
import EtiquetaEspecie from '../components/atoms/EtiquetaEspecie'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useServicios } from '../context/ServiciosContext'
import { formatearPrecio } from '../utils/precios'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function DetalleServicio() {
  const navigate = useNavigate()
  const params = useParams()
  const contexto = useServicios()
  const id = Number(params.id)
  const servicio = contexto.servicios.find((s) => s.id === id)

  useTituloPagina(servicio ? servicio.nombre : 'Servicio')
  if (contexto.cargando) {
    return (
      <PlantillaPublica>
        <MensajeCarga texto="Cargando servicio..." />
      </PlantillaPublica>
    )
  }
  if (!servicio) {
    return (
      <PlantillaPublica>
        <h1 className="h3">Servicio no encontrado</h1>
        <p>No existe un servicio con el código "{params.id}".</p>
        <Boton onClick={() => navigate('/servicios')}>Ir a servicios</Boton>
      </PlantillaPublica>
    )
  }

  return (
    <PlantillaPublica>
      <article className="card shadow-sm">
        <div className="card-body">
          <p><EtiquetaEspecie especie={servicio.especie} /></p>
          <h1 className="h3">{servicio.nombre}</h1>
          <p className="mb-1">Categoría: {servicio.categoria}</p>
          <p className="mb-1">Duración: {servicio.duracion}</p>
          <p className="mb-1">
            Disponibilidad: {servicio.activo ? 'disponible para agendar de lunes a sábado, de 09:00 a 19:00, en bloques de 30 minutos' : 'no disponible'}
          </p>
          {servicio.obs && <p className="mb-1">Observaciones: {servicio.obs}</p>}
          <p className="fs-4 fw-bold mt-3">{formatearPrecio(servicio.precio)}</p>
          <div className="d-flex gap-2">
            <Boton onClick={() => navigate(`/agendar/${servicio.id}`)}>Agendar cita</Boton>
            <Boton variante="outline-success" onClick={() => navigate(-1)}>Volver</Boton>
          </div>
        </div>
      </article>
    </PlantillaPublica>
  )
}