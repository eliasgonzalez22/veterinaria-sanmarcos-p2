import { useState } from 'react'
import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import { validarNombreCategoria } from '../../utils/validaciones'

export default function FormularioCategoria(props) {
  const [datos, setDatos] = useState({
    nombre: props.inicial ? props.inicial.nombre : '',
    descripcion: props.inicial ? props.inicial.descripcion : '',
  })
  const [errores, setErrores] = useState({ nombre: '', descripcion: '' })

  function enviar(evento) {
    evento.preventDefault()
    const nuevos = {
      nombre: validarNombreCategoria(datos.nombre),
      descripcion: datos.descripcion.length > 150 ? 'La descripción admite hasta 150 caracteres' : '',
    }
    setErrores(nuevos)
    if (!nuevos.nombre && !nuevos.descripcion) {
      props.onEnviar(datos)
    }
  }

  return (
    <Form onSubmit={enviar} noValidate>
      <CampoFormulario
        id="cat-nombre"
        etiqueta="Nombre"
        valor={datos.nombre}
        onCambio={(v) => setDatos({ ...datos, nombre: v })}
        error={errores.nombre}
      />
      <CampoFormulario
        id="cat-descripcion"
        etiqueta="Descripción (opcional)"
        valor={datos.descripcion}
        onCambio={(v) => setDatos({ ...datos, descripcion: v })}
        error={errores.descripcion}
      />
      <div className="d-flex gap-2">
        <Boton tipo="submit" disabled={props.enviando}>{props.enviando ? 'Guardando...' : 'Guardar'}</Boton>
        <Boton variante="outline-secondary" onClick={props.onCancelar}>Cancelar</Boton>
      </div>
    </Form>
  )
}
