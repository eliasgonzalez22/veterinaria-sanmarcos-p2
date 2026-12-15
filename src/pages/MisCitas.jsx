import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Table } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FilaCita from '../components/molecules/FilaCita'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import AvisosVacunas from '../components/molecules/AvisosVacunas'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { useSesion } from '../context/SesionContext'
import { listarCitas, cambiarEstadoCita } from '../services/citaService'
import { listarVacunasPorVencer } from '../services/mascotaService'
import { cambioEstadoRequestDto, estaCerrada } from '../dto/cita.dto'
import { obtenerMensajeError } from '../utils/mensajesError'

export default function MisCitas() {
  const navigate = useNavigate()
  const { sesion } = useSesion()
  const [citas, setCitas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')
  const [porCancelar, setPorCancelar] = useState(null)
  const [avisos, setAvisos] = useState([])
  useTituloPagina('Mis citas')

  useEffect(() => {
    if (!sesion) return undefined
    let vigente = true
    listarVacunasPorVencer()
      .then((vacunas) => { if (vigente) setAvisos(vacunas) })
      .catch(() => {})
    listarCitas()
      .then((lista) => { if (vigente) setCitas(lista) })
      .catch((e) => { if (vigente) setError(obtenerMensajeError(e)) })
      .finally(() => { if (vigente) setCargando(false) })
    return () => { vigente = false }
  }, [sesion])

  async function cancelar(id) {
    setError('')
    try {
      const actualizada = await cambiarEstadoCita(id, cambioEstadoRequestDto('cancelada'))
      setCitas((lista) => lista.map((c) => (c.id === id ? actualizada : c)))
      setExito(`Cita N° ${id} cancelada.`)
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setPorCancelar(null)
    }
  }

  if (!sesion) {
    return (
      <PlantillaPublica>
        <Alert variant="warning">Ingresa a tu cuenta para ver tus citas.</Alert>
        <Boton onClick={() => navigate('/login')}>Ingresar</Boton>
      </PlantillaPublica>
    )
  }

  return (
    <PlantillaPublica>
      <h1 className="h3 mb-3">Mis citas</h1>
      <AvisosVacunas vacunas={avisos} />
      {exito && <Alert variant="success" dismissible onClose={() => setExito('')}>{exito}</Alert>}
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {cargando && <MensajeCarga texto="Cargando tus citas..." />}
      {!cargando && citas.length === 0 && !error && (
        <Alert variant="info">Aún no tienes citas. Elige un servicio para agendar.</Alert>
      )}
      {citas.length > 0 && (
        <Table responsive striped bordered className="align-middle">
          <thead>
            <tr>
              <th>Servicio</th>
              <th>Mascota</th>
              <th>Fecha y hora</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((c) => (
              <FilaCita key={c.id} cita={c}>
                <div className="d-flex flex-wrap gap-2 align-items-center">
                  <Boton variante="outline-success" onClick={() => navigate(`/cita/${c.id}`)}>Comprobante</Boton>
                  {!estaCerrada(c) && porCancelar === c.id && (
                    <>
                      <span>¿Cancelar?</span>
                      <Boton variante="danger" onClick={() => cancelar(c.id)}>Sí</Boton>
                      <Boton variante="outline-secondary" onClick={() => setPorCancelar(null)}>No</Boton>
                    </>
                  )}
                  {!estaCerrada(c) && porCancelar !== c.id && (
                    <Boton variante="outline-danger" onClick={() => setPorCancelar(c.id)}>Cancelar cita</Boton>
                  )}
                </div>
              </FilaCita>
            ))}
          </tbody>
        </Table>
      )}
    </PlantillaPublica>
  )
}
