import { useCallback, useEffect, useState } from 'react'
import { Alert, Col, Form, ProgressBar, Row, Table } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import Indicador from '../components/molecules/Indicador'
import CampoFormulario from '../components/molecules/CampoFormulario'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerReporteAtenciones } from '../services/reporteService'
import { rangoMesActual, validarRango } from '../dto/reporte.dto'
import { formatearPrecio } from '../utils/precios'
import { obtenerMensajeError } from '../utils/mensajesError'

function TablaConteo(props) {
  const maximo = Math.max(1, ...props.filas.map((f) => f.cantidad))
  if (props.filas.length === 0) return <p className="text-muted">Sin datos en el período.</p>
  return (
    <Table responsive size="sm" className="align-middle">
      <thead>
        <tr>
          <th>{props.titulo}</th>
          <th className="w-50">Cantidad</th>
        </tr>
      </thead>
      <tbody>
        {props.filas.map((f) => (
          <tr key={f.nombre}>
            <td>{f.nombre}</td>
            <td>
              <div className="d-flex align-items-center gap-2">
                <ProgressBar className="flex-grow-1" now={(f.cantidad * 100) / maximo} variant="success" aria-label={`${f.nombre}: ${f.cantidad}`} />
                <small className="text-nowrap">{f.cantidad}</small>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export default function AdminReportes() {
  const [rango, setRango] = useState(rangoMesActual())
  const [errorRango, setErrorRango] = useState('')
  const [reporte, setReporte] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  useTituloPagina('Admin · Reportes')

  const consultar = useCallback((desde, hasta) => {
    setCargando(true)
    setError('')
    obtenerReporteAtenciones(desde, hasta)
      .then(setReporte)
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false))
  }, [])

  useEffect(() => {
    const inicial = rangoMesActual()
    consultar(inicial.desde, inicial.hasta)
  }, [consultar])

  function enviar(evento) {
    evento.preventDefault()
    const mensaje = validarRango(rango.desde, rango.hasta)
    setErrorRango(mensaje)
    if (!mensaje) consultar(rango.desde, rango.hasta)
  }

  return (
    <PlantillaAdmin>
      <h1 className="h3 mb-3">Reportes de atención</h1>
      <Form onSubmit={enviar} noValidate className="card card-body shadow-sm mb-4">
        <Row className="align-items-end">
          <Col sm={4}>
            <CampoFormulario id="reporte-desde" etiqueta="Desde" tipo="date" valor={rango.desde}
              onCambio={(v) => setRango({ ...rango, desde: v })} error={errorRango} />
          </Col>
          <Col sm={4}>
            <CampoFormulario id="reporte-hasta" etiqueta="Hasta" tipo="date" valor={rango.hasta}
              onCambio={(v) => setRango({ ...rango, hasta: v })} />
          </Col>
          <Col sm={4} className="mb-3">
            <Boton tipo="submit" disabled={cargando}>{cargando ? 'Consultando...' : 'Ver reporte'}</Boton>
          </Col>
        </Row>
      </Form>
      {error && <Alert variant="danger">{error}</Alert>}
      {cargando && !reporte && <MensajeCarga texto="Generando reporte..." />}
      {reporte && (
        <>
          <p className="text-muted">Período: {reporte.desde} al {reporte.hasta}</p>
          <Row xs={2} lg={5} className="g-3 mb-4">
            <Col><Indicador titulo="Atenciones" valor={reporte.totalAtenciones} /></Col>
            <Col><Indicador titulo="Citas" valor={reporte.totalCitas} /></Col>
            <Col><Indicador titulo="Pacientes nuevos" valor={reporte.pacientesNuevos} /></Col>
            <Col><Indicador titulo="Dueños nuevos" valor={reporte.duenosNuevos} /></Col>
            <Col><Indicador titulo="Valor de citas atendidas" valor={formatearPrecio(reporte.ingresosAtendidos)} /></Col>
          </Row>
          <Row className="g-4">
            <Col lg={6}>
              <h2 className="h5">Citas por estado</h2>
              <TablaConteo titulo="Estado" filas={reporte.citasPorEstado} />
            </Col>
            <Col lg={6}>
              <h2 className="h5">Atenciones por servicio</h2>
              <TablaConteo titulo="Servicio" filas={reporte.atencionesPorServicio} />
            </Col>
            <Col lg={6}>
              <h2 className="h5">Atenciones por día</h2>
              <TablaConteo titulo="Día" filas={reporte.atencionesPorDia} />
            </Col>
            <Col lg={6}>
              <h2 className="h5">Pacientes nuevos</h2>
              {reporte.detallePacientesNuevos.length === 0 ? (
                <p className="text-muted">No se registraron pacientes nuevos.</p>
              ) : (
                <ul>
                  {reporte.detallePacientesNuevos.map((m) => (
                    <li key={m.id}>{m.fechaRegistro}: {m.nombre} ({m.especie}) · {m.duenoNombre}</li>
                  ))}
                </ul>
              )}
            </Col>
          </Row>
        </>
      )}
    </PlantillaAdmin>
  )
}
