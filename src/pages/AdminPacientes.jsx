import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Badge, Form, Modal, Table } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioMascota from '../components/organisms/FormularioMascota'
import Boton from '../components/atoms/Boton'
import CampoTexto from '../components/atoms/CampoTexto'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { listarMascotas, crearMascota } from '../services/mascotaService'
import { listarDuenos } from '../services/usuarioService'
import { mascotaRequestDto } from '../dto/mascota.dto'
import { obtenerMensajeError } from '../utils/mensajesError'

export function filtrarPacientes(mascotas, texto) {
  const busqueda = texto.trim().toLowerCase()
  if (!busqueda) return mascotas
  return mascotas.filter((m) =>
    [m.nombre, m.especie, m.raza, m.duenoNombre, m.duenoEmail].some((v) => (v || '').toLowerCase().includes(busqueda)),
  )
}

export default function AdminPacientes() {
  const navigate = useNavigate()
  const [mascotas, setMascotas] = useState(null)
  const [duenos, setDuenos] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [creando, setCreando] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState('')
  const [error, setError] = useState('')
  useTituloPagina('Admin · Pacientes')

  const cargar = useCallback(() => {
    return Promise.all([listarMascotas(), listarDuenos()])
      .then(([lista, listaDuenos]) => {
        setMascotas(lista)
        setDuenos(listaDuenos)
      })
      .catch((e) => {
        setError(obtenerMensajeError(e))
        setMascotas([])
      })
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  async function crear(datos) {
    setEnviando(true)
    setError('')
    try {
      const nueva = await crearMascota(mascotaRequestDto(datos, datos.duenoId))
      setCreando(false)
      setExito(`Ficha de ${nueva.nombre} creada para ${nueva.duenoNombre}.`)
      await cargar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setEnviando(false)
    }
  }

  const visibles = filtrarPacientes(mascotas || [], busqueda)

  return (
    <PlantillaAdmin>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h3 mb-0">Pacientes</h1>
        <Boton onClick={() => setCreando(true)}>Nueva ficha</Boton>
      </div>
      {exito && <Alert variant="success" dismissible onClose={() => setExito('')}>{exito}</Alert>}
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      <Form.Group className="mb-3" controlId="buscar-paciente">
        <Form.Label>Buscar por mascota o dueño</Form.Label>
        <CampoTexto type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      </Form.Group>
      {mascotas === null && <MensajeCarga texto="Cargando pacientes..." />}
      {mascotas && (
        <Table responsive striped bordered className="align-middle">
          <thead>
            <tr>
              <th>Mascota</th>
              <th>Especie</th>
              <th>Dueño</th>
              <th>Registrada</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((m) => (
              <tr key={m.id}>
                <td>{m.nombre}</td>
                <td>{m.especie}{m.raza && ` · ${m.raza}`}</td>
                <td>{m.duenoNombre}<br /><span className="small text-muted">{m.duenoEmail}</span></td>
                <td>{m.fechaRegistro}</td>
                <td><Badge bg={m.activo ? 'success' : 'secondary'}>{m.activo ? 'Activa' : 'De baja'}</Badge></td>
                <td>
                  <Boton variante="outline-primary" onClick={() => navigate(`/admin/pacientes/${m.id}`)}>Ficha e historial</Boton>
                </td>
              </tr>
            ))}
            {visibles.length === 0 && (
              <tr><td colSpan={6} className="text-muted">No hay pacientes que coincidan con la búsqueda.</td></tr>
            )}
          </tbody>
        </Table>
      )}

      <Modal show={creando} onHide={() => setCreando(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Nueva ficha de paciente</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {creando && (
            <FormularioMascota duenos={duenos} enviando={enviando} onEnviar={crear} onCancelar={() => setCreando(false)} />
          )}
        </Modal.Body>
      </Modal>
    </PlantillaAdmin>
  )
}
