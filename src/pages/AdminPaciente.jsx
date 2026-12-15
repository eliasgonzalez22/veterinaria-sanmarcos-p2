import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Alert, Modal } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import HistorialClinico from '../components/organisms/HistorialClinico'
import FormularioAtencion from '../components/organisms/FormularioAtencion'
import FormularioVacuna from '../components/organisms/FormularioVacuna'
import FormularioMascota from '../components/organisms/FormularioMascota'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerHistorial, registrarAtencion, registrarVacuna, actualizarMascota } from '../services/mascotaService'
import { atencionRequestDto, vacunaRequestDto } from '../dto/historial.dto'
import { mascotaRequestDto } from '../dto/mascota.dto'
import { estaCerrada } from '../dto/cita.dto'
import { obtenerMensajeError } from '../utils/mensajesError'

export default function AdminPaciente() {
  const navigate = useNavigate()
  const params = useParams()
  const [parametros] = useSearchParams()
  const citaInicial = parametros.get('cita')
  const [historial, setHistorial] = useState(null)
  const [modal, setModal] = useState(citaInicial ? 'atencion' : null)
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState('')
  const [error, setError] = useState('')
  useTituloPagina('Admin · Ficha del paciente')

  const cargar = useCallback(() => {
    return obtenerHistorial(params.id)
      .then(setHistorial)
      .catch((e) => setError(obtenerMensajeError(e)))
  }, [params.id])

  useEffect(() => {
    cargar()
  }, [cargar])

  async function ejecutar(operacion, mensaje) {
    setEnviando(true)
    setError('')
    try {
      await operacion()
      setModal(null)
      setExito(mensaje)
      await cargar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setEnviando(false)
    }
  }

  const citasAbiertas = historial ? historial.citas.filter((c) => !estaCerrada(c)) : []

  return (
    <PlantillaAdmin>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <Boton variante="outline-secondary" onClick={() => navigate('/admin/pacientes')}>Volver a pacientes</Boton>
        {historial && (
          <>
            <Boton onClick={() => setModal('atencion')}>Registrar atención</Boton>
            <Boton variante="outline-success" onClick={() => setModal('vacuna')}>Registrar vacuna</Boton>
            <Boton variante="outline-primary" onClick={() => setModal('ficha')}>Editar ficha</Boton>
          </>
        )}
      </div>
      {exito && <Alert variant="success" dismissible onClose={() => setExito('')}>{exito}</Alert>}
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {!historial && !error && <MensajeCarga texto="Cargando ficha..." />}
      {historial && <HistorialClinico historial={historial} />}

      <Modal show={modal !== null && historial !== null} onHide={() => setModal(null)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {modal === 'atencion' && 'Registrar atención'}
            {modal === 'vacuna' && 'Registrar vacuna'}
            {modal === 'ficha' && 'Editar ficha'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {historial && modal === 'atencion' && (
            <FormularioAtencion
              citas={citasAbiertas}
              citaInicial={citaInicial}
              enviando={enviando}
              onCancelar={() => setModal(null)}
              onEnviar={(datos) => ejecutar(
                () => registrarAtencion(historial.mascota.id, atencionRequestDto(datos)),
                'Atención registrada en el historial.',
              )}
            />
          )}
          {historial && modal === 'vacuna' && (
            <FormularioVacuna
              enviando={enviando}
              onCancelar={() => setModal(null)}
              onEnviar={(datos) => ejecutar(
                () => registrarVacuna(historial.mascota.id, vacunaRequestDto(datos)),
                'Vacuna registrada.',
              )}
            />
          )}
          {historial && modal === 'ficha' && (
            <FormularioMascota
              inicial={historial.mascota}
              enviando={enviando}
              onCancelar={() => setModal(null)}
              onEnviar={(datos) => ejecutar(
                () => actualizarMascota(historial.mascota.id, mascotaRequestDto(datos)),
                'Ficha actualizada.',
              )}
            />
          )}
        </Modal.Body>
      </Modal>
    </PlantillaAdmin>
  )
}
