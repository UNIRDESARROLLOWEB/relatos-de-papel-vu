# Relatos de Papel

Proyecto creado para la asignatura Desarrollo Web: Fullstack de la UNIR.

## Despliegue

El proyecto se encuentra desplegado en vercel. 

Puede visitarlo en la siguiente [url](https://relatos-de-papel-vu.vercel.app/)

## Requisitos:
- React: 19

## Testing:
Este proyecto utiliza Vitest para comprobar el correcto funcionamiento del sistema antes del despliegue.

## Estructura y funcionalidades principales

- **Catálogo y búsqueda (`src/hooks/useBooks.js`):** filtrado por título, género, ordenamiento por precio o novedad y cálculo automático de descuentos.
- **Carrito persistente (`src/context/CartContext.jsx`):** gestión de cantidades, subtotal dinámico y almacenamiento en `localStorage`.
- **Sesión e historial (`src/context/AuthContext.jsx`):** inicio de sesión, redirección al perfil y registro de pedidos confirmados.
- **Vistas principales (`src/pages/`):** Inicio, Catálogo, Detalle de libro, Ofertas, Novedades, Login, Perfil y Checkout.