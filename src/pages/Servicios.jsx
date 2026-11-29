import { useNavigate, useParams } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import { Alert } from 'react-bootstrap'
import ListaServicios from '../components/organisms/ListaServicios'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function Servicios() {
  const navigate = useNavigate()
  const params = useParams()
  const contexto = useServicios()
  const servicios = contexto.servicios

  let visibles = servicios
  let titulo = 'Servicios'

  if (params.nombre) {
    visibles = servicios.filter((s) => s.categoria === params.nombre)
    titulo = params.nombre
  }
  if (params.texto) {
    const buscado = params.texto.toLowerCase()
    visibles = servicios.filter((s) => s.nombre.toLowerCase().includes(buscado))
    titulo = `Resultados para "${params.texto}"`
  }

  useTituloPagina(titulo)

  return (
    <PlantillaPublica>
      <h1 className="h3 mb-3">{titulo}</h1>
      {contexto.cargando && <MensajeCarga texto="Cargando servicios..." />}
      {contexto.error && <Alert variant="danger">{contexto.error}</Alert>}
      {!contexto.cargando && !contexto.error && (
        <ListaServicios servicios={visibles} onVerDetalle={(id) => navigate(`/servicio/${id}`)} />
      )}
    </PlantillaPublica>
  )
}