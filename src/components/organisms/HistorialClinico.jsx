import { Badge, Card, Table } from 'react-bootstrap'
import EtiquetaEstadoCita from '../atoms/EtiquetaEstadoCita'
import { ESTADOS_VACUNA } from '../../dto/historial.dto'

export default function HistorialClinico(props) {
  const { mascota, atenciones, vacunas, citas } = props.historial

  return (
    <>
      <Card className="shadow-sm mb-3">
        <Card.Body>
          <div className="d-flex justify-content-between flex-wrap gap-2">
            <div>
              <h1 className="h4 mb-1">Ficha de {mascota.nombre}</h1>
              <p className="text-muted mb-0">
                {mascota.especie}{mascota.raza && ` · ${mascota.raza}`}{mascota.sexo && ` · ${mascota.sexo === 'HEMBRA' ? 'Hembra' : 'Macho'}`}
              </p>
            </div>
            {!mascota.activo && <Badge bg="secondary">Dada de baja</Badge>}
          </div>
          <dl className="row mt-3 mb-0">
            <dt className="col-sm-3">Dueño</dt>
            <dd className="col-sm-9">{mascota.duenoNombre} ({mascota.duenoEmail})</dd>
            <dt className="col-sm-3">Edad</dt>
            <dd className="col-sm-9">{mascota.edad || 'Sin fecha de nacimiento'}</dd>
            <dt className="col-sm-3">Peso</dt>
            <dd className="col-sm-9">{mascota.pesoKg !== '' ? `${mascota.pesoKg} kg` : 'Sin registrar'}</dd>
            <dt className="col-sm-3">Observaciones</dt>
            <dd className="col-sm-9">{mascota.observaciones || '—'}</dd>
            <dt className="col-sm-3">Registrada el</dt>
            <dd className="col-sm-9">{mascota.fechaRegistro}</dd>
          </dl>
        </Card.Body>
      </Card>

      <section aria-labelledby="titulo-vacunas" className="mb-4">
        <h2 id="titulo-vacunas" className="h5">Vacunas</h2>
        {vacunas.length === 0 ? (
          <p className="text-muted">Sin vacunas registradas.</p>
        ) : (
          <Table responsive striped bordered size="sm" className="align-middle">
            <thead>
              <tr>
                <th>Vacuna</th>
                <th>Aplicada</th>
                <th>Vence</th>
                <th>Lote</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {vacunas.map((v) => (
                <tr key={v.id}>
                  <td>{v.nombre}</td>
                  <td>{v.fechaAplicacion}</td>
                  <td>{v.fechaVencimiento}</td>
                  <td>{v.lote || '—'}</td>
                  <td>
                    <Badge bg={ESTADOS_VACUNA[v.estado].color} text={v.estado === 'POR_VENCER' ? 'dark' : undefined}>
                      {ESTADOS_VACUNA[v.estado].texto}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </section>

      <section aria-labelledby="titulo-atenciones" className="mb-4">
        <h2 id="titulo-atenciones" className="h5">Historial clínico</h2>
        {atenciones.length === 0 ? (
          <p className="text-muted">Sin atenciones registradas.</p>
        ) : (
          <ol className="list-unstyled">
            {atenciones.map((a) => (
              <li key={a.id} className="card card-body mb-2">
                <p className="small text-muted mb-1">
                  {a.fecha} {a.hora}{a.servicioNombre && ` · ${a.servicioNombre}`} · Registrado por {a.registradoPor}
                </p>
                <p className="mb-1"><strong>Diagnóstico:</strong> {a.diagnostico}</p>
                {a.tratamiento && <p className="mb-1"><strong>Tratamiento:</strong> {a.tratamiento}</p>}
                {a.medicamentos && <p className="mb-1"><strong>Medicamentos:</strong> {a.medicamentos}</p>}
                {a.pesoKg !== '' && <p className="mb-1"><strong>Peso:</strong> {a.pesoKg} kg</p>}
                {a.proximoControl && <p className="mb-0"><strong>Próximo control:</strong> {a.proximoControl}</p>}
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="titulo-citas-mascota">
        <h2 id="titulo-citas-mascota" className="h5">Citas</h2>
        {citas.length === 0 ? (
          <p className="text-muted">Sin citas.</p>
        ) : (
          <Table responsive size="sm" className="align-middle">
            <thead>
              <tr>
                <th>Fecha y hora</th>
                <th>Servicio</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {citas.map((c) => (
                <tr key={c.id}>
                  <td>{c.fecha} {c.hora}</td>
                  <td>{c.servicioNombre}</td>
                  <td><EtiquetaEstadoCita estado={c.estado} /></td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </section>
    </>
  )
}
