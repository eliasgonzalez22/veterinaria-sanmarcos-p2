import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import {
  listarServicios,
  crearServicio,
  actualizarServicio,
  desactivarServicio,
} from '../services/servicioService'
import {
  listarCategorias,
  crearCategoria,
  actualizarCategoria,
  desactivarCategoria,
} from '../services/categoriaService'
import { obtenerMensajeError } from '../utils/mensajesError'

const ServiciosContext = createContext(null)

export function ServiciosProvider(props) {
  const [servicios, setServicios] = useState([])
  const [listaCategorias, setListaCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const recargar = useCallback(() => {
    return Promise.all([listarServicios(), listarCategorias()])
      .then(([listaServicios, categorias]) => {
        setServicios(listaServicios)
        setListaCategorias(categorias)
        setError('')
      })
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false))
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  async function conRecarga(operacion) {
    const resultado = await operacion()
    await recargar()
    return resultado
  }

  const categoriasActivas = listaCategorias.filter((c) => c.activo)

  const valor = {
    servicios: servicios,
    listaCategorias: listaCategorias,
    categoriasActivas: categoriasActivas,
    categorias: categoriasActivas.map((c) => c.nombre),
    cargando: cargando,
    error: error,
    recargar: recargar,
    crear: (dto) => conRecarga(() => crearServicio(dto)),
    actualizar: (id, dto) => conRecarga(() => actualizarServicio(id, dto)),
    desactivar: (id) => conRecarga(() => desactivarServicio(id)),
    crearCategoria: (dto) => conRecarga(() => crearCategoria(dto)),
    actualizarCategoria: (id, dto) => conRecarga(() => actualizarCategoria(id, dto)),
    desactivarCategoria: (id) => conRecarga(() => desactivarCategoria(id)),
  }

  return <ServiciosContext.Provider value={valor}>{props.children}</ServiciosContext.Provider>
}

export function useServicios() {
  const contexto = useContext(ServiciosContext)
  if (contexto === null) {
    throw new Error('useServicios debe usarse dentro de ServiciosProvider')
  }
  return contexto
}
