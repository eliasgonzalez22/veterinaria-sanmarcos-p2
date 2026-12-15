import { useNavigate, useLocation } from 'react-router-dom'
import { Container, Nav, NavDropdown, Alert } from 'react-bootstrap'
import Boton from '../atoms/Boton'
import { useSesion } from '../../context/SesionContext'
import { esPersonal, nombreRol, ROLES } from '../../utils/roles'

export default function PlantillaAdmin(props) {
  const navigate = useNavigate()
  const ubicacion = useLocation()
  const { sesion, salir: cerrarSesion } = useSesion()

  if (!esPersonal(sesion)) {
    return (
      <Container as="main" className="py-4">
        <Alert variant="warning">Esta sección es solo para el personal de la clínica.</Alert>
        <Boton onClick={() => navigate('/login')}>Ingresar</Boton>
      </Container>
    )
  }

  function esActual(ruta) {
    return ruta === '/admin' ? ubicacion.pathname === '/admin' : ubicacion.pathname.startsWith(ruta)
  }

  function propsEnlace(ruta) {
    return {
      href: ruta,
      onClick: (e) => ir(e, ruta),
      className: esActual(ruta) ? 'activo' : undefined,
      'aria-current': esActual(ruta) ? 'page' : undefined,
    }
  }

  function ir(evento, ruta) {
    evento.preventDefault()
    navigate(ruta)
  }

  function salir() {
    cerrarSesion()
    navigate('/')
  }

  return (
    <>
      <header className="encabezado-panel">
        <Container className="d-flex flex-wrap align-items-center justify-content-between gap-2 py-2">
          <p className="h5 mb-0">Panel · Veterinaria San Marcos</p>
          <nav aria-label="Administración">
            <Nav>
              <Nav.Link {...propsEnlace('/admin')}>Citas</Nav.Link>
              <Nav.Link {...propsEnlace('/admin/pacientes')}>Pacientes</Nav.Link>
              {sesion.rol === ROLES.ADMINISTRADOR && (
                <>
                  <Nav.Link {...propsEnlace('/admin/servicios')}>Servicios</Nav.Link>
                  <Nav.Link {...propsEnlace('/admin/categorias')}>Categorías</Nav.Link>
                </>
              )}
              <Nav.Link {...propsEnlace('/admin/resumen')}>Resumen</Nav.Link>
              {sesion.rol === ROLES.ADMINISTRADOR && (
                <>
                  <Nav.Link {...propsEnlace('/admin/usuarios')}>Usuarios</Nav.Link>
                  <Nav.Link {...propsEnlace('/admin/reportes')}>Reportes</Nav.Link>
                </>
              )}
            </Nav>
          </nav>
          <Nav>
            <NavDropdown title={sesion.nombre} id="menu-cuenta-panel" align="end">
              <NavDropdown.Header>{nombreRol(sesion.rol)}</NavDropdown.Header>
              <NavDropdown.Item href="/" onClick={(e) => ir(e, '/')}>Ver sitio</NavDropdown.Item>
              <NavDropdown.Item href="/perfil" onClick={(e) => ir(e, '/perfil')}>Perfil</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item
                href="/"
                onClick={(e) => {
                  e.preventDefault()
                  salir()
                }}
              >
                Cerrar sesión
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Container>
      </header>
      <Container as="main" className="py-4">{props.children}</Container>
    </>
  )
}
