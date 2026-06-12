## Cambios planeados

### 1. `src/pages/Nosotros.tsx` — LinkedIn del equipo y empresa
- Reemplazar los `href="#"` de cada miembro con su URL real:
  - Rick → `https://www.linkedin.com/in/rickpm/`
  - Gus → `https://www.linkedin.com/in/guscalder/`
  - Dani → `https://www.linkedin.com/in/daniela-medina-a250231b9/`
- Agregar `target="_blank"` y `rel="noopener noreferrer"`.
- Agregar el LinkedIn de la empresa (`https://ve.linkedin.com/company/skilleacademy`) como un ítem visible (por ejemplo, un botón/enlace en el hero o un bloque "Síguenos" al final de la sección equipo).

### 2. `src/components/Footer.tsx` — Limpieza de contacto y logo
- Eliminar las líneas de **Email** y **Teléfono** del bloque "Contáctanos".
- Dejar solo la ubicación, o convertir el bloque en "Síguenos" con el enlace al LinkedIn de la empresa.
- **Logo no visible (imagen 1)**: el logo de Skillea actualmente no aparece en el footer. Añadir el logo (importando `@/assets/logo-skillea.png.asset.json`) arriba del texto descriptivo en la primera columna, con tamaño adecuado para fondo oscuro.

### 3. Desactivar registro de cuentas
- Crear una nueva página `src/pages/SignupClosed.tsx` con un diseño pequeño y coherente con la identidad visual (fondo oscuro, acento `#7EC8E3`/`#F5A623`, ícono de candado/herramienta) que diga algo como:
  > "Estamos trabajando internamente para abrir el ingreso muy pronto. Mientras tanto, déjanos tus datos en Contáctanos."
  - Botones: "Volver al inicio" y "Contáctanos".
- En `src/App.tsx`: cambiar la ruta `/signup` para que renderice `SignupClosed` en vez de `Signup` (mantener el archivo `Signup.tsx` por si se reactiva más adelante).
- En `src/pages/Login.tsx`: el enlace "Regístrate" seguirá apuntando a `/signup`, que ahora mostrará la página de "próximamente". No se cambia el texto.
- (Opcional) En `Navbar.tsx` mobile, el botón "Registrarse" también irá a `/signup` → muestra la misma página.

### Notas técnicas
- No se modifica lógica de auth ni la base de datos; `Signup.tsx` queda intacto para poder reactivarlo cambiando una sola línea en `App.tsx`.
- Todos los enlaces externos a LinkedIn usarán `target="_blank"` + `rel="noopener noreferrer"`.
