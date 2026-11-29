import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import {
  listarServicios,
  crearServicio,
  actualizarServicio,
  desactivarServicio,
} from '../services/servicioService'
import { obtenerMensajeError } from '../utils/mensajesError'

const ServiciosContext = createContext(null)

export function ServiciosProvider(props) {
  const [servicios, setServicios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const recargar = useCallback(() => {
    return listarServicios()
      .then((lista) => {
        setServicios(lista)
        setError('')
      })
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false))
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  async function crear(dto) {
    const nuevo = await crearServicio(dto)
    await recargar()
    return nuevo
  }

  async function actualizar(id, dto) {
    const actualizado = await actualizarServicio(id, dto)
    await recargar()
    return actualizado
  }

  async function desactivar(id) {
    await desactivarServicio(id)
    await recargar()
  }

  const valor = {
    servicios: servicios,
    cargando: cargando,
    error: error,
    crear: crear,
    actualizar: actualizar,
    desactivar: desactivar,
    recargar: recargar,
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
