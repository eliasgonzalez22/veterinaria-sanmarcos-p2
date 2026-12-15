import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Alert } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import HistorialClinico from '../components/organisms/HistorialClinico'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerHistorial } from '../services/mascotaService'
import { obtenerMensajeError } from '../utils/mensajesError'

export default function HistorialMascota() {
  const navigate = useNavigate()
  const params = useParams()
  const [historial, setHistorial] = useState(null)
  const [error, setError] = useState('')
  useTituloPagina('Historial de mi mascota')

  useEffect(() => {
    let vigente = true
    obtenerHistorial(params.id)
      .then((h) => { if (vigente) setHistorial(h) })
      .catch((e) => { if (vigente) setError(obtenerMensajeError(e)) })
    return () => { vigente = false }
  }, [params.id])

  return (
    <PlantillaPublica>
      {error && <Alert variant="danger">{error}</Alert>}
      {!error && !historial && <MensajeCarga texto="Cargando historial..." />}
      {historial && <HistorialClinico historial={historial} />}
      <Boton variante="outline-secondary" onClick={() => navigate('/mis-mascotas')}>Volver a mis mascotas</Boton>
    </PlantillaPublica>
  )
}
