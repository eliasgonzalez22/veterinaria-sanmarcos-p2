import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioContacto, { enlaceCorreo } from '../components/organisms/FormularioContacto'
import { useTituloPagina } from '../hooks/useTituloPagina'

const UBICACION = { lat: -34.17046, lng: -70.74064 }
const DIRECCION = 'Plaza de los Héroes, Rancagua, O’Higgins'
const mapaUrl = `https://www.google.com/maps?q=${UBICACION.lat},${UBICACION.lng}&z=16&output=embed`
const indicacionesUrl = `https://www.google.com/maps/dir/?api=1&destination=${UBICACION.lat},${UBICACION.lng}&travelmode=driving`

export default function Contacto() {
  useTituloPagina('Contacto')

  return (
    <PlantillaPublica>
      <section className="mb-4" aria-labelledby="titulo-contacto">
        <h1 id="titulo-contacto" className="display-6 fw-bold">Contacto y ubicación</h1>
        <p className="lead">Estamos en el centro de Rancagua. Atendemos de lunes a sábado, de 09:00 a 19:00.</p>
      </section>
      <section className="row g-4 align-items-stretch mb-4" aria-label="Datos de ubicación">
        <div className="col-12 col-lg-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h2 className="h4">Veterinaria San Marcos</h2>
              <address className="mb-2">{DIRECCION}</address>
              <p className="mb-1">Teléfono: +56 72 200 0000</p>
              <p>Correo: contacto@sanmarcos.cl</p>
              <p className="small text-muted">Ubicación referencial del proyecto académico.</p>
              <a className="btn btn-success" href={indicacionesUrl} target="_blank" rel="noreferrer">
                Cómo llegar desde mi ubicación
              </a>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-8">
          <div className="ratio ratio-4x3 rounded overflow-hidden shadow-sm">
            <iframe
              title="Mapa interactivo de la ubicación de Veterinaria San Marcos en Rancagua"
              src={mapaUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
      <section className="row justify-content-center" aria-label="Formulario de contacto">
        <div className="col-12 col-lg-8">
          <FormularioContacto onEnviar={(datos) => { window.location.href = enlaceCorreo(datos) }} />
        </div>
      </section>
    </PlantillaPublica>
  )
}
