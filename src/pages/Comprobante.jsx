import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Alert, Col, Row } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import ComprobanteCita from '../components/organisms/ComprobanteCita'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useSesion } from '../context/SesionContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerCita } from '../services/citaService'
import { obtenerMensajeError } from '../utils/mensajesError'
import { esPersonal } from '../utils/roles'

export default function Comprobante() {
  const navigate = useNavigate()
  const params = useParams()
  const { sesion } = useSesion()
  const [cita, setCita] = useState(null)
  const [error, setError] = useState('')
  useTituloPagina('Comprobante de cita')

  useEffect(() => {
    let vigente = true
    obtenerCita(params.id)
      .then((c) => { if (vigente) setCita(c) })
      .catch((e) => { if (vigente) setError(obtenerMensajeError(e)) })
    return () => { vigente = false }
  }, [params.id])

  const Plantilla = esPersonal(sesion) ? PlantillaAdmin : PlantillaPublica

  return (
    <Plantilla>
      <Row className="justify-content-center">
        <Col xs={12} md={9} lg={7}>
          {error && <Alert variant="danger">{error}</Alert>}
          {!error && !cita && <MensajeCarga texto="Cargando comprobante..." />}
          {cita && <ComprobanteCita cita={cita} />}
          <div className="d-flex gap-2 mt-3 no-imprimir">
            {cita && <Boton onClick={() => window.print()}>Imprimir o guardar PDF</Boton>}
            <Boton variante="outline-secondary" onClick={() => navigate(-1)}>Volver</Boton>
          </div>
        </Col>
      </Row>
    </Plantilla>
  )
}
