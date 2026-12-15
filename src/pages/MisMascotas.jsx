import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Alert, Card, Modal } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioMascota from '../components/organisms/FormularioMascota'
import AvisosVacunas from '../components/molecules/AvisosVacunas'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useTituloPagina } from '../hooks/useTituloPagina'
import {
  listarMascotas,
  crearMascota,
  actualizarMascota,
  desactivarMascota,
  listarVacunasPorVencer,
} from '../services/mascotaService'
import { mascotaRequestDto } from '../dto/mascota.dto'
import { obtenerMensajeError } from '../utils/mensajesError'

export default function MisMascotas() {
  const navigate = useNavigate()
  const [parametros] = useSearchParams()
  const [mascotas, setMascotas] = useState(null)
  const [avisos, setAvisos] = useState([])
  const [editando, setEditando] = useState(parametros.get('nueva') ? {} : null)
  const [porBaja, setPorBaja] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState('')
  const [error, setError] = useState('')
  useTituloPagina('Mis mascotas')

  const cargar = useCallback(() => {
    return Promise.all([listarMascotas(), listarVacunasPorVencer()])
      .then(([lista, vacunas]) => {
        setMascotas(lista)
        setAvisos(vacunas)
      })
      .catch((e) => {
        setError(obtenerMensajeError(e))
        setMascotas([])
      })
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  async function guardar(datos) {
    setEnviando(true)
    setError('')
    try {
      const dto = mascotaRequestDto(datos)
      if (editando.id) {
        await actualizarMascota(editando.id, dto)
        setExito(`Ficha de ${dto.nombre} actualizada.`)
      } else {
        await crearMascota(dto)
        setExito(`${dto.nombre} quedó registrada.`)
      }
      setEditando(null)
      await cargar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setEnviando(false)
    }
  }

  async function darDeBaja(mascota) {
    setError('')
    try {
      await desactivarMascota(mascota.id)
      setExito(`${mascota.nombre} fue dada de baja. Su historial se conserva.`)
      await cargar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setPorBaja(null)
    }
  }

  return (
    <PlantillaPublica>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h3 mb-0">Mis mascotas</h1>
        <Boton onClick={() => setEditando({})}>Registrar mascota</Boton>
      </div>
      <AvisosVacunas vacunas={avisos} />
      {exito && <Alert variant="success" dismissible onClose={() => setExito('')}>{exito}</Alert>}
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {mascotas === null && <MensajeCarga texto="Cargando tus mascotas..." />}
      {mascotas && mascotas.length === 0 && (
        <Alert variant="info">Aún no registras mascotas. Regístrala para poder agendar sus citas.</Alert>
      )}
      <ul className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 list-unstyled">
        {(mascotas || []).map((m) => (
          <li className="col" key={m.id}>
            <Card as="article" className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column">
                <Card.Title as="h2" className="h5">{m.nombre}</Card.Title>
                <p className="text-muted mb-1">{m.especie}{m.raza && ` · ${m.raza}`}</p>
                <p className="small mb-2">
                  {m.edad || 'Edad sin registrar'}{m.pesoKg !== '' && ` · ${m.pesoKg} kg`}
                </p>
                <div className="d-flex flex-wrap gap-2 mt-auto">
                  <Boton onClick={() => navigate(`/mis-mascotas/${m.id}`)}>Historial</Boton>
                  <Boton variante="outline-primary" onClick={() => setEditando(m)}>Editar</Boton>
                  {porBaja === m.id ? (
                    <>
                      <Boton variante="danger" onClick={() => darDeBaja(m)}>Confirmar baja</Boton>
                      <Boton variante="outline-secondary" onClick={() => setPorBaja(null)}>No</Boton>
                    </>
                  ) : (
                    <Boton variante="outline-danger" onClick={() => setPorBaja(m.id)}>Dar de baja</Boton>
                  )}
                </div>
              </Card.Body>
            </Card>
          </li>
        ))}
      </ul>

      <Modal show={editando !== null} onHide={() => setEditando(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editando && editando.id ? `Editar a ${editando.nombre}` : 'Registrar mascota'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {editando !== null && (
            <FormularioMascota
              inicial={editando.id ? editando : null}
              enviando={enviando}
              onEnviar={guardar}
              onCancelar={() => setEditando(null)}
            />
          )}
        </Modal.Body>
      </Modal>
    </PlantillaPublica>
  )
}
