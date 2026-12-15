import { Fragment } from 'react'
import EtiquetaEstadoCita from '../atoms/EtiquetaEstadoCita'
import { formatearPrecio } from '../../utils/precios'

export default function ComprobanteCita(props) {
  const cita = props.cita
  const filas = [
    ['N.º de comprobante', cita.comprobante],
    ['Emitido el', cita.creadaEl || '—'],
    ['Cliente', cita.nombre],
    ['Correo', cita.email],
    ['Mascota', `${cita.mascota} (${cita.especie})`],
    ['Servicio', cita.servicioNombre],
    ['Duración', cita.duracion ? `${cita.duracion} min` : '—'],
    ['Fecha y hora', `${cita.fecha} a las ${cita.hora}`],
    ['Motivo', cita.motivo || '—'],
    ['Valor', formatearPrecio(cita.precio || 0)],
  ]

  return (
    <article className="card shadow-sm comprobante">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <p className="text-muted small mb-1">Veterinaria San Marcos · Rancagua</p>
            <h1 className="h4 mb-0">Comprobante de cita</h1>
          </div>
          <EtiquetaEstadoCita estado={cita.estado} />
        </div>
        <dl className="row mt-3 mb-0">
          {filas.map(([etiqueta, valor]) => (
            <Fragment key={etiqueta}>
              <dt className="col-sm-4">{etiqueta}</dt>
              <dd className="col-sm-8">{valor}</dd>
            </Fragment>
          ))}
        </dl>
        {cita.observacion && (
          <p className="mt-2 mb-0"><strong>Observación clínica:</strong> {cita.observacion}</p>
        )}
        <p className="text-muted small mt-3 mb-0">
          Comprobante de solicitud de cita. El pago se realiza en la clínica; no corresponde a un pago en línea.
        </p>
      </div>
    </article>
  )
}
