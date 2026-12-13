# 📚 Relatos de Papel

Aplicación web (SPA) para la librería **Relatos de Papel**. Desarrollada en la asignatura *Desarrollo Web: Full Stack* del Máster Universitario en Ingeniería del Software y Sistemas Informáticos de la **UNIR**.

🔗 **Demo en producción:** [relatos-de-papel-vu.vercel.app](https://relatos-de-papel-vu.vercel.app/)

---

## Tabla de contenidos

- [Contexto del proyecto](#contexto-del-proyecto)
- [Funcionalidades implementadas](#funcionalidades-implementadas)
- [Stack tecnológico](#stack-tecnológico)
- [Primeros pasos](#primeros-pasos)
- [Usuarios de prueba](#usuarios-de-prueba)
- [Rutas de la aplicación](#rutas-de-la-aplicación)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Gestión de estado y persistencia](#gestión-de-estado-y-persistencia)
- [Testing](#testing)
- [Despliegue](#despliegue)
- [Arquitectura de referencia](#arquitectura-de-referencia)
- [Hoja de ruta](#hoja-de-ruta)
- [Equipo](#equipo)

---

## Contexto del proyecto

Los hábitos de lectura han cambiado y la compra de libros se ha movido en buena parte a internet. Relatos de Papel apuesta por la transformación digital para llegar más allá de su tienda física sin perder su esencia de librería independiente.

La plataforma busca que cualquier lector pueda:

- Explorar el catálogo desde cualquier lugar y dispositivo.
- Buscar y filtrar libros por distintos criterios.
- Gestionar un carrito de compra de forma intuitiva.
- Consultar su historial de pedidos.
- Comprar con una experiencia segura, accesible y rápida.

Este repositorio contiene el **frontend** de la plataforma: la capa cliente en React que más adelante se conectará con los servicios backend descritos en la [arquitectura de referencia](#arquitectura-de-referencia).

---

## Funcionalidades implementadas

| Módulo | Qué hace | Dónde está |
|---|---|---|
| **Catálogo** | 500 libros con portada, autor, género, sinopsis, año y precio | `src/data/books.js`, `src/pages/BooksPage.jsx` |
| **Búsqueda y filtros** | Búsqueda por título, filtro por género y orden por precio (asc/desc) o novedad | `src/hooks/useBooks.js`, `src/components/SearchBar.jsx` |
| **Descuentos** | Cálculo automático del precio final y etiqueta de oferta (`-X%`) | `useBooks.js`, `BookCard.jsx` |
| **Detalle de libro** | Ficha completa con sinopsis, precio original/rebajado y botón de añadir al carrito | `src/pages/BookDetailPage.jsx` |
| **Ofertas** | Listado de los libros con descuento activo | `src/pages/OffersPage.jsx` |
| **Novedades** | Catálogo ordenado por año de publicación (más recientes primero) | `src/pages/NewReleasesPage.jsx` |
| **Carrito** | Panel lateral con subtotal en vivo, cambio de cantidades y eliminación de ítems; contador en la barra de navegación | `src/context/CartContext.jsx`, `src/components/CartDrawer.jsx` |
| **Sesión** | Login con usuarios de prueba, redirección al perfil y cierre de sesión | `src/context/AuthContext.jsx`, `src/pages/LoginPage.jsx` |
| **Rutas protegidas** | `/profile` y `/checkout` exigen sesión; sin ella se redirige a `/login` | `src/components/ProtectedRoute.jsx` |
| **Checkout** | Resumen del pedido, confirmación y generación de un ID de pedido (`ORD-XXXXXX`) | `src/pages/CheckoutPage.jsx` |
| **Historial de pedidos** | Últimos 5 pedidos del usuario con fecha, productos y total | `src/components/PurchaseHistory.jsx`, `src/pages/ProfilePage.jsx` |
| **Página 404** | Vista para cualquier ruta no definida | `src/pages/NotFoundPage.jsx` |

> Los precios se muestran en soles (**S/**).

---

## Stack tecnológico

| Categoría | Tecnología |
|---|---|
| UI | [React 19](https://react.dev/) |
| Enrutado | [React Router 7](https://reactrouter.com/) |
| Bundler / dev server | [Vite 8](https://vite.dev/) |
| Testing | [Vitest 5](https://vitest.dev/) + [Testing Library](https://testing-library.com/) + jsdom |
| Linter | [Oxlint](https://oxc.rs/docs/guide/usage/linter) |
| Estilos | CSS propio (`src/styles/relatos.css`) |
| Hosting | [Vercel](https://vercel.com/) |

---

## Primeros pasos

### Requisitos

- **Node.js** 20.19+ o 22.12+ (lo exige Vite 8; recomendado: la LTS más reciente)
- **npm** (viene con Node)

### Instalación

```bash
git clone https://github.com/UNIRDESARROLLOWEB/relatos-de-papel-vu.git
cd relatos-de-papel-vu
npm install
```

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo en `http://localhost:5173` |
| `npm test` | Ejecuta los tests en modo *watch* |
| `npx vitest run` | Ejecuta los tests una sola vez |
| `npm run build` | **Ejecuta los tests** y, si todos pasan, genera el build de producción en `dist/` |
| `npx oxlint` | Analiza el código con el linter |

> ⚠️ El script `build` corre `vitest run` antes de `vite build`. Si algún test falla, el build (y por lo tanto el despliegue) se detiene.

---

## Usuarios de prueba

La autenticación es simulada en el cliente con los usuarios definidos en `src/data/users.js`. Todos usan la contraseña **`123456`**:

| Nombre | Correo |
|---|---|
| Andre Diaz | `andre@relatos.com` |
| Marta Magallon | `marta@relatos.com` |
| Luis Criado | `luis@relatos.com` |
| Christian Peña | `christian@relatos.com` |
| Eduardo Robledo | `eduardo@relatos.com` |

> El formulario de login viene precargado con `andre@relatos.com` / `123456` para agilizar las pruebas.

---

## Rutas de la aplicación

| Ruta | Vista | Acceso |
|---|---|---|
| `/` | Landing (bienvenida e integrantes) | Pública |
| `/books` | Catálogo con búsqueda y filtros | Pública |
| `/books/:id` | Detalle de un libro | Pública |
| `/offers` | Ofertas | Pública |
| `/new` | Novedades | Pública |
| `/login` | Inicio de sesión | Pública |
| `/profile` | Perfil e historial de pedidos | 🔒 Requiere sesión |
| `/checkout` | Finalizar compra | 🔒 Requiere sesión |
| `*` | Página 404 | Pública |

---

## Estructura del proyecto

```
relatos-de-papel-vu/
├── public/                 # Recursos estáticos (favicon, iconos)
├── src/
│   ├── assets/             # Imágenes usadas por los componentes
│   ├── components/         # Componentes reutilizables
│   │   ├── BookCard.jsx        # Tarjeta de libro (precio, descuento, género)
│   │   ├── BookList.jsx        # Grid de libros + estado vacío
│   │   ├── BookPrice.jsx       # Precios, y aplicación de descuentos
│   │   ├── CartDrawer.jsx      # Panel lateral del carrito
│   │   ├── Footer.jsx          # Pie con el equipo de desarrollo
│   │   ├── Loader.jsx          # Indicador de carga
│   │   ├── Navbar.jsx          # Navegación, contador del carrito y sesión
│   │   ├── ProtectedRoute.jsx  # Guarda de rutas privadas
│   │   ├── PurchaseHistory.jsx # Últimos pedidos del usuario
│   │   └── SearchBar.jsx       # Búsqueda, filtro por género y orden
│   ├── context/            # Estado global (Context API)
│   │   ├── AuthContext.jsx     # Sesión e historial de pedidos
│   │   └── CartContext.jsx     # Carrito de compra
│   ├── data/               # Datos simulados
│   │   ├── books.js            # Catálogo (500 libros)
│   │   ├── teamMembers.js      # Integrantes del equipo
│   │   └── users.js            # Usuarios de prueba
│   ├── hooks/
│   │   └── useBooks.js         # Carga, filtrado, orden y descuentos del catálogo
│   ├── pages/              # Una vista por ruta
│   ├── styles/
│   │   └── relatos.css         # Estilos globales
│   ├── tests/              # Tests de Vitest
│   ├── App.jsx             # Proveedores de contexto + definición de rutas
│   ├── main.jsx            # Punto de entrada (BrowserRouter)
│   └── setupTests.js       # Configuración de jest-dom
├── index.html
├── package.json
└── vite.config.js          # Vite + configuración de Vitest (jsdom)
```

---

## Gestión de estado y persistencia

El estado global se maneja con **React Context API**, con dos proveedores que envuelven toda la aplicación en `App.jsx`:

- **`AuthProvider`**: usuario en sesión, `login` / `logout`, registro de pedidos (`recordOrder`) y pedidos filtrados por usuario.
- **`CartProvider`**: ítems del carrito, apertura del panel, total y número de unidades.

Para que la sesión, el carrito y el historial sobrevivan a una recarga de página, se guardan en `localStorage`:

| Clave | Contenido |
|---|---|
| `relatos_current_user` | Usuario autenticado |
| `relatos_cart_items` | Ítems del carrito |
| `relatos_orders_history` | Historial de pedidos confirmados |

El hook `useBooks` simula una petición al backend con un retardo de 350 ms antes de exponer el catálogo. Así la UI ya está preparada para estados de carga cuando se conecte con una API real.

---

## Testing

Los tests usan **Vitest** con **Testing Library** sobre un DOM simulado (**jsdom**) y están en `src/tests/`:

| Archivo | Qué verifica |
|---|---|
| `AppTest.test.jsx` | La ruta `/` muestra la landing; `/books` muestra el catálogo |
| `ProtectedRoute.test.jsx` | Entrar a `/checkout` o `/profile` sin sesión redirige al login |

```bash
npx vitest run
```

---

## Despliegue

El proyecto está desplegado en **Vercel**: [relatos-de-papel-vu.vercel.app](https://relatos-de-papel-vu.vercel.app/).

Como `npm run build` ejecuta los tests antes de compilar, un cambio que rompa algún test no llega a producción.

### Flujo de trabajo

1. Crear una rama desde `main` con un prefijo descriptivo: `feat/…`, `bugfix/…`, `docs/…`, `refactor/…`.
2. Hacer commits siguiendo [Conventional Commits](https://www.conventionalcommits.org/es/) (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`).
3. Abrir un *pull request* hacia `main` para revisión.

---

## Arquitectura de referencia

Esta SPA es la **capa cliente** de una plataforma pensada para crecer hacia una arquitectura de microservicios:

```mermaid
flowchart TB
    FE["⚛️ Frontend React<br/>(este repositorio)"]
    STRIPE1["💳 Stripe<br/>Pasarela de pago"]
    GW["Spring Cloud Gateway"]
    EUREKA["Netflix Eureka<br/>Registro de servicios"]

    subgraph MS["Microservicios Spring Boot"]
        direction LR
        S1["Servicio 1"]
        S2["Servicio 2"]
        S3["Servicio 3"]
        S4["Servicio 4"]
    end

    DB1[("MySQL")]
    DB2[("MySQL")]
    DB3[("MySQL")]
    DB4[("MySQL")]
    ES[("Elasticsearch")]
    STRIPE2["💳 Stripe"]

    FE -- HTTPS --> STRIPE1
    FE -- "HTTP(S)" --> GW
    GW --> EUREKA
    GW --> S1
    GW --> S4
    MS -. "registro" .-> EUREKA
    S1 --> DB1
    S2 --> DB2
    S3 --> DB3
    S4 --> DB4
    S4 --> ES
    S2 -- HTTPS --> STRIPE2
    S1 <--> S2
    S2 <--> S3
    S3 <--> S4
```

| Componente | Papel |
|---|---|
| **Frontend React** | Interfaz de usuario; se comunica con el backend solo a través del gateway |
| **Spring Cloud Gateway** | Punto de entrada único: enruta las peticiones al microservicio que corresponda |
| **Netflix Eureka** | Registro y descubrimiento de servicios |
| **Microservicios Spring Boot** | Lógica de negocio separada por dominio (catálogo, pedidos, pagos, usuarios…) |
| **MySQL** | Una base de datos por microservicio |
| **Elasticsearch** | Motor de búsqueda del catálogo (título, autor, género, palabras clave) |
| **Stripe** | Pasarela de pago segura |

Hoy el frontend trabaja con datos locales (`src/data/`). Los contextos (`AuthContext`, `CartContext`) y el hook `useBooks` concentran el acceso a los datos, así que migrar a llamadas HTTP contra el gateway implica cambios localizados en esas piezas y no en las vistas.

---

## Hoja de ruta

La visión completa de Relatos de Papel incluye funcionalidades que se irán incorporando junto con el backend:

**Usuarios**
- [x] Inicio de sesión y rutas protegidas
- [ ] Registro con correo y contraseña
- [ ] Recuperación segura de contraseña

**Catálogo y búsqueda**
- [x] Búsqueda por título y filtro por género
- [x] Orden por precio y fecha de publicación
- [ ] Búsqueda por autor y palabras clave (Elasticsearch)
- [ ] Orden por popularidad
- [ ] Control de inventario: stock en tiempo real y libros agotados

**Carrito y pago**
- [x] Carrito persistente con cantidades y total
- [x] Descuentos aplicados por libro
- [ ] Cupones con validación automática
- [ ] Pago con tarjeta, PayPal y otros métodos mediante pasarela segura (Stripe)

**Pedidos**
- [x] Historial de pedidos
- [ ] Estado del envío y rastreo con número de seguimiento
- [ ] Cancelación o modificación de pedidos antes del envío
- [ ] Soporte para incidencias (retrasos, daños, reembolsos, reenvíos)
- [ ] Productos digitales con acceso instantáneo vinculado a la cuenta

**Comunidad**
- [ ] Reseñas de libros comprados, con moderación

**Requisitos no funcionales**
- [ ] Interfaz multilingüe con selector de idioma en la cuenta
- [ ] Diseño responsive y accesible (personas con discapacidad)
- [ ] Comunicaciones cifradas (HTTPS extremo a extremo)
- [ ] Búsquedas en menos de 2 s con al menos 10 000 usuarios concurrentes

---

## Equipo

| Integrante | Responsabilidad |
|---|---|
| Marta Maleyka Magallon Escobar | Base, sesión y despliegue |
| Sigi Andre Diaz Quiroz | Catálogo y novedades |
| Luis Criado San Miguel | Libro, carrito y ofertas |
| Christian Vladimir Peña Valladares | Checkout, perfil y contacto |
| Eduardo Robledo Martinez | Pantallas extra, estilos e IA |

---

<sub>Proyecto académico, Universidad Internacional de La Rioja (UNIR).</sub>