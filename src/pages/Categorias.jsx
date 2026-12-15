import { useNavigate } from 'react-router-dom'
import { Alert } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import Boton from '../components/atoms/Boton'
import MensajeCarga from '../components/atoms/MensajeCarga'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function Categorias() {
  const navigate = useNavigate()
  const contexto = useServicios()
  useTituloPagina('Categorías')

  return (
    <PlantillaPublica>
      <h1 className="h3 mb-3">Categorías de servicios</h1>
      {contexto.cargando && <MensajeCarga texto="Cargando categorías..." />}
      {contexto.error && <Alert variant="danger">{contexto.error}</Alert>}
      <ul className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 list-unstyled">
        {contexto.categoriasActivas.map((c) => (
          <li className="col" key={c.id}>
            <article className="card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h5">{c.nombre}</h2>
                {c.descripcion && <p className="mb-1">{c.descripcion}</p>}
                <p className="text-muted">{c.cantidadServicios} servicios disponibles</p>
                <Boton
                  variante="outline-success"
                  onClick={() => navigate(`/categoria/${encodeURIComponent(c.nombre)}`)}
                >
                  Ver servicios
                </Boton>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </PlantillaPublica>
  )
}
