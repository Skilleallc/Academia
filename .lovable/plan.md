## Diagnóstico

El logo actual (`public/logo.png`) es un pixel-art de la palabra **SKILLEA** + un personaje alcanzando una estrella, **sobre una tarjeta blanca con padding**. Al ponerlo sobre el header oscuro:

1. La tarjeta blanca se ve como un "sticker" pegado, rompe el dark theme.
2. El logo **ya dice "SKILLEA"**, pero al lado hay un `<span>Skillea</span>` → la marca aparece duplicada.
3. El header usa un gradiente azul→navy (`#0d1117` → `#1b2a6b`) que pelea con el fondo `#070b14` del resto del sitio.

## Cambios

### 1. Logo limpio (PNG transparente, sin tarjeta)
- Procesar `public/logo.png` con ImageMagick para:
  - Quitar el fondo blanco → PNG transparente.
  - Recortar el padding sobrante (trim).
- Subir el resultado como Lovable Asset (`src/assets/logo-skillea.png.asset.json`) para que viva en CDN.
- Borrar `public/logo.png` viejo.

### 2. Navbar: usar logo como wordmark
- En `src/components/Navbar.tsx`:
  - Importar el nuevo asset y usar su `url`.
  - **Eliminar** el `<span>Skillea</span>` (queda duplicado con el wordmark del logo).
  - Subir altura del logo de `h-9` → `h-8` (más fino y proporcional sin la tarjeta).
  - Añadir un `drop-shadow` sutil (`drop-shadow(0 0 12px rgba(126,200,227,0.25))`) para integrarlo con el dark.
  - `alt="Skillea"` se mantiene (SEO).

### 3. Header plano coherente con el sitio
- Reemplazar el gradiente azul→navy por:
  - **Sin scroll**: `rgba(7,11,20,0.6)` plano + sin borde.
  - **Con scroll**: `rgba(13,17,23,0.9)` plano + `backdrop-blur(12px)` + borde inferior `rgba(255,255,255,0.06)`.
- Mantiene el resto intacto: nav links centrados, underline gradiente activo, botón "Contáctanos" naranja, menú mobile.

## Archivos tocados

- `public/logo.png` → eliminado
- `src/assets/logo-skillea.png.asset.json` → nuevo (pointer a CDN)
- `src/components/Navbar.tsx` → editar logo + headerStyle

## Lo que NO cambia

- Estructura del nav, rutas, links, auth, botón Contáctanos.
- Indicador de link activo (underline gradiente cian→naranja).
- Tipografía y spacing del nav.
- Mobile menu.
