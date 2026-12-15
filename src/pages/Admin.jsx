import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Modal, Table } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FilaCita from '../components/molecules/FilaCita'
import CampoTexto from '../components/atoms/CampoTexto'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import EtiquetaEstadoCita from '../components/atoms/EtiquetaEstadoCita'
import { formatearPrecio } from '../utils/precios'
import { obtenerMensajeError } from '../utils/mensajesError'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { listarCitas, cambiarEstadoCita } from '../services/citaService'
import { cambioEstadoRequestDto, estaCerrada } from '../dto/cita.dto'

const TEXTO_ESTADO = {
  confirmada: 'confirmada',
  reprogramada: 'reprogramada',
  atendida: 'marcada como atendida',
  cancelada: 'cancelada',
}

export default function Admin() {
  const navigate = useNavigate()
  const [citas, setCitas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')
  const [editando, setEditando] = useState(null)
  const [propuesta, setPropuesta] = useState('')
  const [procesando, setProcesando] = useState(null)
  const [citaSeleccionada, setCitaSeleccionada] = useState(null)
  useTituloPagina('Admin · Citas')

  useEffect(() => {
    let vigente = true
    listarCitas()
      .then((lista) => { if (vigente) setCitas(lista) })
      .catch((e) => { if (vigente) setError(obtenerMensajeError(e)) })
      .finally(() => { if (vigente) setCargando(false) })
    return () => { vigente = false }
  }, [])

  async function cambiar(id, estado, nuevaFecha, nuevaHora) {
    setProcesando(id)
    setError('')
    setExito('')
    try {
      const actualizada = await cambiarEstadoCita(id, cambioEstadoRequestDto(estado, nuevaFecha, nuevaHora))
      setCitas((lista) => lista.map((c) => (c.id === id ? actualizada : c)))
      setExito(`Cita N° ${id} ${TEXTO_ESTADO[estado]}.`)
      return true
    } catch (e) {
      setError(obtenerMensajeError(e))
      return false
    } finally {
      setProcesando(null)
    }
  }

  async function enviarPropuesta(id) {
    if (!propuesta) return
    const [fecha, hora] = propuesta.split('T')
    const ok = await cambiar(id, 'reprogramada', fecha, hora)
    if (ok) {
      setEditando(null)
      setPropuesta('')
    }
  }

  return (
    <PlantillaAdmin>
      <h1 className="h3 mb-3">Solicitudes de cita</h1>
      {exito && <Alert variant="success" dismissible onClose={() => setExito('')}>{exito}</Alert>}
      {error && <Alert variant="danger" role="alert" dismissible onClose={() => setError('')}>{error}</Alert>}
      {cargando && <MensajeCarga texto="Cargando citas..." />}
      {!cargando && !error && citas.length === 0 && (
        <Alert variant="info">Todavía no hay solicitudes.</Alert>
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
                <div className="d-flex flex-column gap-2">
                  <Boton variante="outline-secondary" onClick={() => setCitaSeleccionada(c)}>
                    Ver ficha
                  </Boton>
                  <Boton variante="outline-secondary" onClick={() => navigate(`/cita/${c.id}`)}>
                    Comprobante
                  </Boton>
                  {c.mascotaId && (
                    <Boton variante="outline-secondary" onClick={() => navigate(`/admin/pacientes/${c.mascotaId}`)}>
                      Historial de {c.mascota}
                    </Boton>
                  )}
                  {!estaCerrada(c) && (
                    <>
                      {c.estado !== 'confirmada' && (
                        <Boton variante="success" disabled={procesando === c.id} onClick={() => cambiar(c.id, 'confirmada')}>
                          Confirmar
                        </Boton>
                      )}
                      <Boton variante="outline-primary" onClick={() => setEditando(editando === c.id ? null : c.id)}>
                        Proponer otro horario
                      </Boton>
                      {editando === c.id && (
                        <div className="d-flex gap-2">
                          <CampoTexto
                            type="datetime-local"
                            step={1800}
                            aria-label="Nuevo horario"
                            value={propuesta}
                            onChange={(e) => setPropuesta(e.target.value)}
                          />
                          <Boton disabled={procesando === c.id} onClick={() => enviarPropuesta(c.id)}>Enviar</Boton>
                        </div>
                      )}
                      {c.estado === 'confirmada' && c.mascotaId && (
                        <Boton variante="outline-success" onClick={() => navigate(`/admin/pacientes/${c.mascotaId}?cita=${c.id}`)}>
                          Registrar atención
                        </Boton>
                      )}
                      {c.estado === 'confirmada' && !c.mascotaId && (
                        <Boton variante="outline-success" disabled={procesando === c.id} onClick={() => cambiar(c.id, 'atendida')}>
                          Marcar atendida
                        </Boton>
                      )}
                      <Boton variante="outline-danger" disabled={procesando === c.id} onClick={() => cambiar(c.id, 'cancelada')}>
                        Cancelar
                      </Boton>
                    </>
                  )}
                </div>
              </FilaCita>
            ))}
          </tbody>
        </Table>
      )}

      <Modal show={Boolean(citaSeleccionada)} onHide={() => setCitaSeleccionada(null)} centered>
        {citaSeleccionada && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>Ficha de solicitud #{citaSeleccionada.id}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p className="text-muted">Comprobante de solicitud de cita; no corresponde a un pago en línea.</p>
              <dl className="row mb-0">
                <dt className="col-sm-4">Cliente</dt>
                <dd className="col-sm-8">{citaSeleccionada.nombre || 'No informado'}</dd>
                <dt className="col-sm-4">Correo</dt>
                <dd className="col-sm-8">{citaSeleccionada.email || 'No informado'}</dd>
                <dt className="col-sm-4">Mascota</dt>
                <dd className="col-sm-8">{citaSeleccionada.mascota} ({citaSeleccionada.especie})</dd>
                <dt className="col-sm-4">Servicio</dt>
                <dd className="col-sm-8">{citaSeleccionada.servicioNombre}</dd>
                <dt className="col-sm-4">Fecha y hora</dt>
                <dd className="col-sm-8">{citaSeleccionada.fecha} · {citaSeleccionada.hora}</dd>
                <dt className="col-sm-4">Valor</dt>
                <dd className="col-sm-8">{formatearPrecio(citaSeleccionada.precio || 0)}</dd>
                <dt className="col-sm-4">Estado</dt>
                <dd className="col-sm-8"><EtiquetaEstadoCita estado={citaSeleccionada.estado} /></dd>
              </dl>
              {citaSeleccionada.observacion && (
                <p className="mt-3 mb-0"><strong>Observación clínica:</strong> {citaSeleccionada.observacion}</p>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Boton variante="outline-secondary" onClick={() => setCitaSeleccionada(null)}>Cerrar</Boton>
              <Boton onClick={() => window.print()}>Imprimir ficha</Boton>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </PlantillaAdmin>
  )
}
