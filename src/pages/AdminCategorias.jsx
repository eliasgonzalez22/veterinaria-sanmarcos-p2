import { useState } from 'react'
import { Alert, Badge, Modal, Table } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioCategoria from '../components/organisms/FormularioCategoria'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { categoriaRequestDto } from '../dto/categoria.dto'
import { obtenerMensajeError } from '../utils/mensajesError'

export default function AdminCategorias() {
  const contexto = useServicios()
  const [editando, setEditando] = useState(null)
  const [porDesactivar, setPorDesactivar] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState('')
  const [error, setError] = useState('')
  useTituloPagina('Admin · Categorías')

  async function ejecutar(operacion, mensaje) {
    setEnviando(true)
    setError('')
    setExito('')
    try {
      await operacion()
      setExito(mensaje)
      return true
    } catch (e) {
      setError(obtenerMensajeError(e))
      return false
    } finally {
      setEnviando(false)
    }
  }

  async function guardar(datos) {
    const ok = editando.id
      ? await ejecutar(() => contexto.actualizarCategoria(editando.id, categoriaRequestDto(datos)), 'Categoría actualizada.')
      : await ejecutar(() => contexto.crearCategoria(categoriaRequestDto(datos)), 'Categoría creada.')
    if (ok) setEditando(null)
  }

  async function desactivar(categoria) {
    await ejecutar(() => contexto.desactivarCategoria(categoria.id), `Categoría "${categoria.nombre}" desactivada.`)
    setPorDesactivar(null)
  }

  function reactivar(categoria) {
    ejecutar(
      () => contexto.actualizarCategoria(categoria.id, categoriaRequestDto(categoria, true)),
      `Categoría "${categoria.nombre}" reactivada.`,
    )
  }

  return (
    <PlantillaAdmin>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h3 mb-0">Categorías del catálogo</h1>
        <Boton onClick={() => setEditando({})}>Nueva categoría</Boton>
      </div>
      {exito && <Alert variant="success" dismissible onClose={() => setExito('')}>{exito}</Alert>}
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {contexto.cargando && <MensajeCarga texto="Cargando categorías..." />}
      <Table responsive striped bordered className="align-middle">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Servicios activos</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {contexto.listaCategorias.map((c) => (
            <tr key={c.id}>
              <td>{c.nombre}</td>
              <td>{c.descripcion || '—'}</td>
              <td>{c.cantidadServicios}</td>
              <td>
                <Badge bg={c.activo ? 'success' : 'secondary'}>{c.activo ? 'Activa' : 'Desactivada'}</Badge>
              </td>
              <td>
                <div className="d-flex flex-wrap gap-2">
                  <Boton variante="outline-primary" onClick={() => setEditando(c)}>Editar</Boton>
                  {c.activo && porDesactivar !== c.id && (
                    <Boton variante="outline-danger" onClick={() => setPorDesactivar(c.id)}>Desactivar</Boton>
                  )}
                  {c.activo && porDesactivar === c.id && (
                    <>
                      <span>¿Desactivar?</span>
                      <Boton variante="danger" disabled={enviando} onClick={() => desactivar(c)}>Sí</Boton>
                      <Boton variante="outline-secondary" onClick={() => setPorDesactivar(null)}>No</Boton>
                    </>
                  )}
                  {!c.activo && (
                    <Boton variante="outline-success" disabled={enviando} onClick={() => reactivar(c)}>Reactivar</Boton>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <p className="text-muted small">
        Una categoría con servicios activos no se puede desactivar: primero mueve o desactiva sus servicios.
      </p>

      <Modal show={editando !== null} onHide={() => setEditando(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editando && editando.id ? 'Editar categoría' : 'Nueva categoría'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {editando !== null && (
            <FormularioCategoria
              inicial={editando.id ? editando : null}
              enviando={enviando}
              onEnviar={guardar}
              onCancelar={() => setEditando(null)}
            />
          )}
        </Modal.Body>
      </Modal>
    </PlantillaAdmin>
  )
}
