import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Badge, Col, ProgressBar, Row, Table } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import Indicador from '../components/molecules/Indicador'
import AvisosVacunas from '../components/molecules/AvisosVacunas'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerCriticos } from '../services/reporteService'
import { obtenerMensajeError } from '../utils/mensajesError'

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

function nombreDia(fecha) {
  return DIAS[new Date(`${fecha}T12:00:00`).getDay()]
}

export default function AdminResumen() {
  const navigate = useNavigate()
  const contexto = useServicios()
  const [criticos, setCriticos] = useState(null)
  const [error, setError] = useState('')
  useTituloPagina('Admin · Resumen')

  useEffect(() => {
    let vigente = true
    obtenerCriticos()
      .then((c) => { if (vigente) setCriticos(c) })
      .catch((e) => { if (vigente) setError(obtenerMensajeError(e)) })
    return () => { vigente = false }
  }, [])

  return (
    <PlantillaAdmin>
      <h1 className="h3 mb-3">Resumen e ítems críticos</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      {!criticos && !error && <MensajeCarga texto="Calculando ítems críticos..." />}
      {criticos && (
        <>
          <Row xs={2} lg={4} className="g-3 mb-4">
            <Col><Indicador titulo="Citas por confirmar" valor={criticos.citasPendientes} alerta={criticos.citasPendientes > 0} /></Col>
            <Col><Indicador titulo="Días con agenda crítica" valor={criticos.diasCriticos.length} alerta={criticos.diasCriticos.length > 0} /></Col>
            <Col><Indicador titulo="Vacunas por vencer" valor={criticos.vacunasPorVencer.length} alerta={criticos.vacunasPorVencer.length > 0} /></Col>
            <Col><Indicador titulo="Servicios activos" valor={contexto.servicios.length} /></Col>
          </Row>

          <section aria-labelledby="titulo-agenda" className="mb-4">
            <h2 id="titulo-agenda" className="h5">Disponibilidad de los próximos días</h2>
            <p className="text-muted small">
              Un día es crítico cuando le quedan {criticos.umbralLibres} bloques libres o menos (de 20 bloques de 30 minutos).
            </p>
            <Table responsive bordered className="align-middle">
              <thead>
                <tr>
                  <th>Día</th>
                  <th>Bloques libres</th>
                  <th>Ocupación</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {criticos.proximosDias.map((d) => (
                  <tr key={d.fecha}>
                    <td className="text-capitalize">{nombreDia(d.fecha)} {d.fecha}</td>
                    <td>{d.libres} de {d.total}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <ProgressBar
                          className="flex-grow-1"
                          now={d.porcentajeOcupacion}
                          variant={d.critico ? 'danger' : d.porcentajeOcupacion >= 50 ? 'warning' : 'success'}
                          aria-label={`Ocupación ${d.porcentajeOcupacion}%`}
                        />
                        <small className="text-nowrap">{d.porcentajeOcupacion}%</small>
                      </div>
                    </td>
                    <td>{d.critico ? <Badge bg="danger">Crítico</Badge> : <Badge bg="success">Con cupos</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </section>

          <section aria-labelledby="titulo-vacunas-criticas" className="mb-4">
            <h2 id="titulo-vacunas-criticas" className="h5">Vacunas vencidas o por vencer</h2>
            {criticos.vacunasPorVencer.length === 0
              ? <p className="text-muted">No hay vacunas por vencer en los próximos 30 días.</p>
              : <AvisosVacunas vacunas={criticos.vacunasPorVencer} />}
          </section>

          <section aria-labelledby="titulo-controles" className="mb-4">
            <h2 id="titulo-controles" className="h5">Próximos controles (7 días)</h2>
            {criticos.controlesProximos.length === 0 ? (
              <p className="text-muted">No hay controles programados.</p>
            ) : (
              <ul>
                {criticos.controlesProximos.map((c) => (
                  <li key={`${c.mascotaId}-${c.fecha}`}>
                    {c.fecha}: {c.mascotaNombre} ({c.duenoNombre}) · {c.diagnostico}{' '}
                    <Boton variante="link" onClick={() => navigate(`/admin/pacientes/${c.mascotaId}`)}>Ver ficha</Boton>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <Boton onClick={() => navigate('/admin')}>Gestionar citas</Boton>
        </>
      )}
    </PlantillaAdmin>
  )
}
