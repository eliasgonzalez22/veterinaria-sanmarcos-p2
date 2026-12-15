# Veterinaria San Marcos · Frontend (EFT)

**Backend:** https://github.com/eliasgonzalez22/veterinaria-sanmarcos-p3-backend

**Documentación del proyecto (Google Drive):** https://drive.google.com/drive/folders/1DLfZtx6ix_a1IyR5G7Z-I99Fv8B1fT5A?usp=drive_link

**Video de presentación EFT:** https://drive.google.com/file/d/1Cod1-lyaavLWZyNk6i-fYgOwmWiVtY9i/view?usp=drive_link

**Página desplegada (usada en el video del EFT, 15-12-2026):** http://98.83.157.113:5173 · **Swagger:** http://98.83.157.113:8081/swagger-ui.html

La IP pública de la EC2 cambia cada vez que se inicia el laboratorio de AWS Academy; con la instancia encendida, `despliegue/ver-direcciones.sh` (repositorio backend) muestra la dirección vigente.

**Equipo:** Equipo 1 · Sección 003D
**Curso:** DSY1104 · Desarrollo Fullstack II · Duoc UC · 2026

## Integrantes

| Nombre | Correo institucional | GitHub |
|---|---|---|
| Elias Gonzalez Abraham Hernandez | eliaa.gonzalez@duocuc.cl | eliasgonzalez22 |
| Javier Ignacio Alegría Vargas | jav.alegria@duocuc.cl | jav-rgb |
| Sebastian Manuel Leon Rodriguez | sebas.leonr@duocuc.cl | |

## Caso

**Veterinaria San Marcos (Forma A)**, una clínica veterinaria en Rancagua que ofrece consultas, vacunación, cirugías menores, desparasitación y exámenes para perros, gatos y otras especies.

## Descripción

Aplicación web en React que permite a los dueños de mascotas revisar el catálogo de servicios de la veterinaria, registrarse e ingresar, y solicitar una cita eligiendo mascota, fecha y hora. La recepción accede a un panel donde confirma, reprograma, atiende o cancela citas, y el administrador además gestiona el catálogo de servicios (crear, editar y desactivar) y los usuarios. Desde la Parcial 3 todos los datos (usuarios, servicios y citas) vienen de la API Spring Boot y se guardan en MySQL.

## Aportes de desarrollo (`jav-rgb`)

- **Inicio:** incorporación de una imagen de atención veterinaria en la portada.
- **Contacto:** página con mapa y enlace a Google Maps para una ubicación veterinaria de referencia en Rancagua.
- **Ofertas:** selección de servicios destacados del catálogo, enlazados a su detalle; los precios se muestran sin inventar descuentos.
- **Blog:** dos artículos informativos con sus vistas de detalle y enlaces a fuentes veterinarias.
- **Administración de citas:** ficha imprimible con los datos de la solicitud, su estado y el valor del servicio. Es un comprobante de solicitud, no de pago.

## Aportes de desarrollo (`eliasgonzalez22`)

- **Base del proyecto:** configuración con React, Vite, React Router y React Bootstrap, y la estructura de carpetas con Atomic Design (átomos, moléculas, organismos, plantillas y páginas).
- **Catálogo:** listado de los 31 servicios con filtro por categoría, buscador, detalle de cada servicio y cálculo de precios (incluye el recargo de urgencia fuera de horario).
- **Acceso de usuarios:** formularios de ingreso y registro con validaciones, usuarios con roles (dueño y recepcionista), sesión guardada en `localStorage`, y menú que cambia según la sesión.
- **Perfil:** página para ver los datos y editar el nombre del usuario.
- **Flujo de citas:** solicitud con mascota, fecha y hora, confirmación de datos, pantalla de resultado y "Mis citas" con el estado de cada una.
- **Panel de recepción:** confirmar citas o proponer otro horario, CRUD de servicios (crear, editar y eliminar), resumen con ítems críticos, y listado de usuarios con su historial.
- **Estado y datos:** servicios con `localStorage` (`servicioService`, `usuarioService`, `citaService`) y `ServiciosContext` para compartir el catálogo en toda la app.
- **Páginas informativas:** Nosotros y Categorías.
- **Pruebas unitarias con Vitest:** pruebas de funciones, de los tres servicios y de componentes (botón, etiqueta y formulario de login), con reporte de cobertura.
- **Estilo visual (Parcial 3):** `styles/tema.css` con la paleta de la clínica sobre las variables de Bootstrap, sin estilos en línea y con `lang="es"`.
- **Integración con el backend (Parcial 3, [PR #3](https://github.com/eliasgonzalez22/veterinaria-sanmarcos-p2/pull/3)):** Axios, login y registro contra la API, sesión persistente con JWT, rutas protegidas por rol y mensajes de error sin `alert()`.

## Estructura de `src`

Los componentes siguen **Atomic Design**:

```
src/
├── components/
│   ├── atoms/          Boton, CampoTexto, Selector, EtiquetaEspecie,
│   │                   EtiquetaEstadoCita, Icono
│   ├── molecules/      BuscadorServicios, CampoFormulario, FilaCita,
│   │                   SelectorFechaHora, TarjetaServicio
│   ├── organisms/      Navbar, Footer, ListaServicios, FormularioLogin,
│   │                   FormularioRegistro, FormularioSolicitudCita,
│   │                   FormularioServicio
│   └── templates/      PlantillaPublica, PlantillaAdmin
├── pages/              Inicio, Servicios, DetalleServicio, Ofertas, Blog,
│                       Contacto, Login, Registro, Agendar, Confirmacion,
│                       Resultado, MisCitas, Admin, AdminServicios,
│                       AdminServicioForm, AdminResumen, AdminUsuarios,
│                       Perfil, SinPermiso, NoEncontrada
├── routes/             RutaProtegida (acceso por sesión y rol)
├── context/            ServiciosContext (catálogo), SesionContext (sesión)
├── services/           api (Axios), authService y usuarioService (API),
│                       sesionService (token), servicioService y
│                       citaService (API)
├── dto/                auth.dto, usuario.dto, servicio.dto y cita.dto
├── hooks/              useTituloPagina
├── utils/              precios, validaciones, roles, mensajesError
└── styles/             tema.css (estilo visual propio)
```

Las pruebas (`*.test.js` / `*.test.jsx`) están junto al archivo que prueban.

## Tecnologías

- React 19 y Vite 8
- React Router 7 (navegación)
- Bootstrap 5.3 y React Bootstrap 2 (diseño responsivo)
- Vitest, Testing Library y jsdom (pruebas unitarias y cobertura)
- Axios (consumo de la API REST del backend)

## Cómo ejecutar

```bash
npm install
cp .env.example .env   # dirección del backend (VITE_API_URL)
npm run dev
```

El login, el registro, el perfil y la lista de usuarios necesitan el backend encendido
(ver su README). Si abres el frontend con el reenvío de puertos de VS Code, reenvía también el puerto 8081.

Otros comandos:

```bash
npm run test:run   # ejecuta las pruebas una vez
npm run test:cov   # pruebas con reporte de cobertura
npm run build      # genera la versión de producción
```

## Usuarios de prueba (del backend)

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@sanmarcos.cl | 123456 |
| Recepcionista | recepcion@sanmarcos.cl | 123456 |
| Dueño de mascota | dueno@sanmarcos.cl | 123456 |

También se pueden crear dueños nuevos desde `/registro`. Son datos de demostración, no cuentas reales.

## Integración con el backend (Parcial 3)

| Pieza | Archivo | Qué hace |
|---|---|---|
| Instancia de Axios | `src/services/api.js` | `baseURL` desde `VITE_API_URL`, `timeout` de 10 s, agrega `Authorization: Bearer <token>` y detecta el 401 de un token vencido. |
| Services | `src/services/authService.js`, `usuarioService.js`, `servicioService.js`, `citaService.js` | Una función por operación de la API; las pantallas no usan Axios directamente. |
| DTO | `src/dto/*.dto.js` | Arman el cuerpo exacto de cada petición y adaptan la respuesta a la vista (por ejemplo, la duración en minutos o la fecha y hora de la cita). |
| Catálogo | `src/context/ServiciosContext.jsx` | Carga los servicios de `GET /servicios` (público) con estado de carga y error. |
| Rol actualizado | `src/context/SesionContext.jsx` | Al cargar la página pide `GET /auth/me`; si el administrador cambió el rol, la interfaz usa el nuevo. |
| Sesión | `src/services/sesionService.js`, `src/context/SesionContext.jsx` | Guarda el token, lo recupera al recargar y cierra la sesión cuando vence. |
| Rutas por rol | `src/routes/RutaProtegida.jsx`, `src/App.jsx` | Sin sesión lleva al login; con un rol sin permiso muestra "Sin permiso". |
| Mensajes de error | `src/utils/mensajesError.js` | Distingue error del servidor, tiempo agotado y falta de conexión. Sin `alert()`. |

### Dónde se guarda el token y por qué

Se guarda en **`sessionStorage`**:

- **Sobrevive a la recarga** de la página (IE3.3.2) y **se borra al cerrar la pestaña**, así no queda guardado días en el equipo, como pasaría con `localStorage`.
- **Riesgo:** un script inyectado en la página (XSS) podría leerlo. Se reduce porque React escapa el texto que muestra, no se usa `innerHTML` y el token dura 60 minutos.
- **Alternativa más segura:** una cookie `HttpOnly` emitida por el backend, que JavaScript no puede leer, pero requiere protección CSRF. Queda como mejora.
- **Al cerrar sesión o vencer el token:** se borra del navegador y la interfaz vuelve al login. Una copia ya emitida sigue siendo válida hasta su vencimiento, porque el backend no guarda una lista de tokens revocados.

### Permisos en la interfaz

| Ruta | Quién entra |
|---|---|
| `/agendar/:id`, `/confirmacion`, `/resultado`, `/mis-citas`, `/mis-mascotas`, `/mis-mascotas/:id` | Dueño de mascota |
| `/admin`, `/admin/resumen`, `/admin/pacientes`, `/admin/pacientes/:id` | Recepcionista y Administrador |
| `/admin/servicios`, `/admin/categorias`, `/admin/usuarios`, `/admin/reportes` | Solo Administrador |
| `/perfil`, `/cita/:id` (comprobante; la API verifica que la cita sea suya o que sea personal) | Cualquier usuario con sesión |

Ocultar un botón o una ruta no es seguridad: el backend vuelve a comprobar el token y el rol en cada solicitud y responde 401 o 403.

## Pruebas de integración realizadas (17-11-2026)

Frontend en `localhost:5173` y backend en `localhost:8081` (EC2 con reenvío de puertos de VS Code).

| # | Prueba | Resultado esperado | Obtenido |
|---|---|---|---|
| 1 | Login del dueño | `POST /auth/login` 200 y redirige a Mis citas | ✅ |
| 2 | Recargar la página con sesión | La sesión se mantiene | ✅ |
| 3 | Login con clave incorrecta | "Correo o contraseña incorrectos" en la página | ✅ |
| 4 | Registro con un correo existente | "Ya existe una cuenta con ese correo" (409) | ✅ |
| 5 | `/admin/usuarios` sin sesión y luego ingresar como Administrador | Va al login y vuelve a la página pedida | ✅ |
| 6 | Lista de usuarios como Administrador | "Cargando usuarios..." y luego la tabla desde MySQL | ✅ |
| 7 | Cerrar sesión | Se borra el token de `sessionStorage` | ✅ |
| 8 | Recepcionista o dueño en `/admin/usuarios` | "No tienes permiso para ver esta página" | ✅ |
| 9 | Backend sin respuesta | "No fue posible contactar la API..." | ✅ |

### Pruebas de catálogo y citas con la API (29-11-2026, ejecutadas en la EC2)

| # | Prueba | Resultado esperado | Obtenido |
|---|---|---|---|
| 10 | Catálogo sin sesión | Los servicios cargan desde `GET /servicios` | ✅ Cargaron 31 servicios sin iniciar sesión |
| 11 | Administrador crea, edita y desactiva un servicio | El cambio queda en MySQL y se ve en el catálogo | ✅ Servicio `QAJ001` creado, editado, visto en el catálogo y desactivado |
| 12 | Dueño intenta `POST /servicios` en Swagger | 403 | ✅ `POST /api/v1/servicios` respondió 403 |
| 13 | Dueño agenda una cita | 201 y aparece en Mis citas | ✅ Cita N.º 1 creada y visible en Mis citas con estado Pendiente |
| 14 | Otro dueño agenda el mismo día y hora | 409 "Ya existe una cita agendada para esa fecha y hora" | ✅ El segundo dueño recibió el conflicto 409; pudo agendar en otro horario |
| 15 | Recepcionista confirma y reprograma | Estado actualizado; 409 si el horario está ocupado | ✅ Confirmó una cita; horario ocupado dio 409 y uno libre quedó Reprogramada |
| 16 | Administrador cambia el rol de un usuario con sesión abierta | La siguiente petición ya usa el rol nuevo | ✅ Con el JWT previo, `GET /auth/me` devolvió `RECEPCIONISTA` tras cambiar el rol |
| 17 | Administrador desactiva una cuenta con sesión abierta | La siguiente petición responde 401 y se cierra la sesión | ✅ La API devolvió 401 y la sesión frontend terminó en `/login` |

Nota: la prueba 16 se verificó reutilizando el JWT previo en Swagger. La cuenta QA y el servicio `QAJ001` quedaron desactivados al finalizar.

Pruebas unitarias en la entrega de la EP3: 70 pruebas (17 archivos). En el EFT: 114 pruebas (31 archivos); ver la sección Módulos del EFT.

## Módulos del EFT

| Módulo | Pantalla | Endpoint |
|---|---|---|
| Categorías (CRUD, filtro del catálogo) | `/admin/categorias`, `/categorias`, `/categoria/:nombre` | `/api/v1/categorias` |
| Mascotas del dueño y fichas de pacientes | `/mis-mascotas`, `/admin/pacientes` | `/api/v1/mascotas` |
| Historial clínico y de vacunas, avisos de vencimiento | `/mis-mascotas/:id`, `/admin/pacientes/:id`, Mis citas | `/mascotas/{id}/historial`, `/atenciones`, `/vacunas`, `/vacunas/por-vencer` |
| Solicitud con mascota, motivo y bloque libre | `/agendar/:id` | `GET /disponibilidad`, `POST /citas` |
| Comprobante consultable e imprimible | `/cita/:id` | `GET /citas/{id}` |
| Ítems críticos (agenda, citas por confirmar, vacunas, controles) | `/admin/resumen` | `GET /reportes/criticos` |
| Reportes de atenciones por período y pacientes nuevos | `/admin/reportes` | `GET /reportes/atenciones` |
| Perfil | `/perfil` | `PUT /usuarios/{id}` |
| Contacto validado y mapa con indicaciones | `/contacto` | — |
| Renovación de la sesión | Automática (10 minutos antes de vencer, si hay actividad) | `POST /auth/renovar` |

### Pruebas unitarias y cobertura

```bash
npm run test:run   # ejecuta todas las pruebas
npm run test:cov   # pruebas + cobertura (texto en la terminal y reporte HTML en coverage/index.html)
```

La cobertura mide `src/utils`, `src/services`, `src/dto` y `src/components`. Las páginas se prueban en el navegador (pruebas de integración de este README).

## Material complementario

Carpeta de Google Drive con el ERS V2, el documento de cobertura y las capturas responsivas:
https://drive.google.com/drive/folders/1DLfZtx6ix_a1IyR5G7Z-I99Fv8B1fT5A?usp=drive_link