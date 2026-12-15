import { Container, Navbar as BarraNav, Nav, NavDropdown } from 'react-bootstrap'
import BuscadorServicios from '../molecules/BuscadorServicios'
import { esPersonal } from '../../utils/roles'

export default function Navbar(props) {
  function ir(evento, ruta) {
    evento.preventDefault()
    props.onNavegar(ruta)
  }

  function esActual(ruta) {
    const actual = props.rutaActual || ''
    return ruta === '/' ? actual === '/' : actual.startsWith(ruta)
  }

  function enlace(ruta) {
    return {
      href: ruta,
      onClick: (e) => ir(e, ruta),
      className: esActual(ruta) ? 'activo' : undefined,
      'aria-current': esActual(ruta) ? 'page' : undefined,
    }
  }

  return (
    <header>
      <BarraNav expand="xl" variant="dark" className="barra-principal" aria-label="Principal">
        <Container>
          <BarraNav.Brand href="/" onClick={(e) => ir(e, '/')}>
            🐾 Veterinaria San Marcos
          </BarraNav.Brand>
          <BarraNav.Toggle aria-controls="menuPrincipal" aria-label="Abrir menú" />
          <BarraNav.Collapse id="menuPrincipal">
            <Nav className="me-auto">
              <Nav.Link {...enlace('/')}>Inicio</Nav.Link>
              <Nav.Link {...enlace('/servicios')}>Servicios</Nav.Link>
              <NavDropdown title="Categorías" id="menu-categorias" active={esActual('/categoria')}>
                {props.categorias.map((c) => (
                  <NavDropdown.Item
                    key={c}
                    href={`/categoria/${c}`}
                    onClick={(e) => ir(e, `/categoria/${encodeURIComponent(c)}`)}
                  >
                    {c}
                  </NavDropdown.Item>
                ))}
              </NavDropdown>
              <Nav.Link {...enlace('/ofertas')}>Ofertas</Nav.Link>
              <Nav.Link {...enlace('/blog')}>Blog</Nav.Link>
              <Nav.Link {...enlace('/nosotros')}>Nosotros</Nav.Link>
              <Nav.Link {...enlace('/contacto')}>Contacto</Nav.Link>
            </Nav>
            <div className="buscador-barra my-2 my-xl-0 me-xl-3">
              <BuscadorServicios onBuscar={props.onBuscar} />
            </div>
            <Nav>
              {props.sesion ? (
                <NavDropdown
                  title={props.sesion.nombre}
                  id="menu-cuenta"
                  align="end"
                  active={['/admin', '/mis-mascotas', '/mis-citas', '/perfil'].some(esActual)}
                >
                  {esPersonal(props.sesion) ? (
                    <NavDropdown.Item {...enlace('/admin')} active={esActual('/admin')}>Panel</NavDropdown.Item>
                  ) : (
                    <>
                      <NavDropdown.Item {...enlace('/mis-mascotas')} active={esActual('/mis-mascotas')}>
                        Mis mascotas
                      </NavDropdown.Item>
                      <NavDropdown.Item {...enlace('/mis-citas')} active={esActual('/mis-citas')}>
                        Mis citas
                      </NavDropdown.Item>
                    </>
                  )}
                  <NavDropdown.Item {...enlace('/perfil')} active={esActual('/perfil')}>Perfil</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item
                    href="/"
                    onClick={(e) => {
                      e.preventDefault()
                      props.onSalir()
                    }}
                  >
                    Cerrar sesión
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <>
                  <Nav.Link {...enlace('/login')}>Ingresar</Nav.Link>
                  <Nav.Link {...enlace('/registro')}>Crear cuenta</Nav.Link>
                </>
              )}
            </Nav>
          </BarraNav.Collapse>
        </Container>
      </BarraNav>
    </header>
  )
}