import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Row, Col, Alert } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioServicio from '../components/organisms/FormularioServicio'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { servicioRequestDto } from '../dto/servicio.dto'
import { obtenerMensajeError } from '../utils/mensajesError'

const CATEGORIAS_BASE = ['Consultas', 'Vacunación', 'Cirugía', 'Desparasitación', 'Exámenes', 'Otros']

export default function AdminServicioForm() {
  const navigate = useNavigate()
  const params = useParams()
  const contexto = useServicios()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')
  const categorias = [...new Set([...CATEGORIAS_BASE, ...contexto.servicios.map((s) => s.categoria)])]
  const editando = params.id !== undefined
  const servicio = editando ? contexto.servicios.find((s) => s.id === Number(params.id)) : null

  useTituloPagina(editando ? 'Admin · Editar servicio' : 'Admin · Nuevo servicio')

  if (editando && contexto.cargando) {
    return (
      <PlantillaAdmin>
        <MensajeCarga texto="Cargando servicio..." />
      </PlantillaAdmin>
    )
  }

  if (editando && !servicio) {
    return (
      <PlantillaAdmin>
        <Alert variant="danger">El servicio no existe.</Alert>
        <Boton onClick={() => navigate('/admin/servicios')}>Volver</Boton>
      </PlantillaAdmin>
    )
  }

  async function guardar(datos) {
    setEnviando(true)
    setError('')
    try {
      const dto = servicioRequestDto(datos)
      if (editando) {
        await contexto.actualizar(servicio.id, dto)
      } else {
        await contexto.crear(dto)
      }
      navigate('/admin/servicios')
    } catch (e) {
      setError(obtenerMensajeError(e))
      setEnviando(false)
    }
  }

  return (
    <PlantillaAdmin>
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          {error && <Alert variant="danger">{error}</Alert>}
          <FormularioServicio
            inicial={servicio}
            categorias={categorias}
            enviando={enviando}
            onEnviar={guardar}
            onCancelar={() => navigate('/admin/servicios')}
          />
        </Col>
      </Row>
    </PlantillaAdmin>
  )
}
