import EtiquetaEstadoCita from '../atoms/EtiquetaEstadoCita'

export default function FilaCita(props) {
  const cita = props.cita

  return (
    <tr>
      <td>{cita.servicioNombre}</td>
      <td>{cita.mascota}</td>
      <td>{cita.fecha} {cita.hora}</td>
      <td>
        <EtiquetaEstadoCita estado={cita.estado} />
      </td>
      {props.children && <td>{props.children}</td>}
    </tr>
  )
}