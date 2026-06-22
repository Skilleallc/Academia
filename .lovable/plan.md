
## Objetivo

Aplicar el sistema visual claro estilo Coursera/Duolingo en toda la app. Solo el Career Tree (`/study-catalog` y su canvas) mantiene el fondo oscuro porque es el "mapa RPG".

## Cambios

### 1. Tokens (base del sistema)

**`src/index.css`** — Reescribir `:root` con la paleta nueva (HSL para shadcn + variables CSS crudas para uso directo):

- `--background` blanco, `--foreground` casi negro (#111827)
- `--primary` = azul EdTech (#2563EB), `--accent` = ámbar (#F59E0B), añadir `--success` = emerald (#10B981)
- `--muted`, `--border`, `--input`, `--ring` alineados a #F1F3F5 / #E5E7EB / #D1D5DB / azul
- Variables crudas para usos puntuales: `--blue-soft`, `--blue-border`, `--amber-soft`, `--amber-border`, `--emerald-soft`, `--emerald-border`, `--bg-secondary`, `--bg-tertiary`
- Sombras `--shadow-sm/md/lg`
- Variables `--st-*` para el Skill Tree (dark)
- Eliminar bloque `.dark` (la app es light-only; el árbol usa sus propios tokens `--st-*`)

### 2. Tailwind (`tailwind.config.ts`)

Añadir paletas semánticas a `theme.extend.colors`:

- `success` (emerald) con `DEFAULT`/`foreground`/`soft`/`border`
- `accent` ya existe — ajustar para mapear al ámbar
- `blue.soft`, `blue.border`, `amber.soft`, `amber.border`, `emerald.soft`, `emerald.border`
- `surface` (= bg-secondary) y `surface-alt` (= bg-tertiary)
- `boxShadow`: `card`, `card-hover`

### 3. Componentes globales

- **`Navbar.tsx`** — Fondo blanco, borde inferior `--border-light`, links `text-secondary` → hover `text-primary`, activo azul con underline 2px. CTA principal en ámbar.
- **`Footer.tsx`** — Fondo `--bg-secondary`, texto secundario.
- **`Hero.tsx`** — Fondo blanco/secundario alterno, h1 `text-foreground`, botón primario azul, secundario outline.
- **`ServiceCard.tsx` / `ServiceSection.tsx` / `Testimonials.tsx`** — Cards blancas con borde `--border-light`, sombra `card`, hover lift.

### 4. Páginas a remapear (quitar dark hardcodeado)

Reemplazar `#070b14`, `#0d1117`, `rgba(255,255,255,0.05)`, `#94a3b8` por tokens light en:

- `Profile.tsx` y subcomponentes (`PersonalInfoForm`, `PasswordChangeForm`, `ProgressPipeline`, `SkillsRadarChart`, `BehavioralReport`, `ProgressDetailDialog`)
- `Academy.tsx` + `AcademiaIntro.tsx` + `SystemGuide.tsx` (incluye roadmap de fases con la spec emerald/ámbar/dashed)
- `Diagnostic.tsx` + componentes de `diagnostic/`
- `Training.tsx`, `Coaching.tsx`, `Staffing.tsx`, `Nosotros.tsx`, `Contact.tsx`, `MaterialAudiovisual.tsx`, `TrainingMaterials.tsx`, `Checkout.tsx`
- `Login.tsx`, `Signup.tsx`, `ForgotPassword.tsx`, `ResetPassword.tsx`, `SignupClosed.tsx`, `NotFound.tsx`
- `NotificationBell.tsx` (popover) — cambiar a tema claro (mantiene los íconos coloreados)
- `Admin.tsx` + `admin/*`

### 5. Skill Tree (mantener dark — solo migrar a tokens `--st-*`)

- `StudyCatalog.tsx`, `ClassicTreeView.tsx`, `LeftPanel.tsx`, `RightPanel.tsx`, `TreeHUD.tsx`, `BossModal.tsx`, `PathSelector.tsx`, `SkillTreeSidebar.tsx`, `WeeklyLeaderboardModal.tsx`
- Conservar paleta de paths (rose/blue/violet/emerald) y colores actuales de nodos
- Reemplazar literales `#0D1117` / `rgba(255,255,255,0.05)` por `var(--st-bg)` / `var(--st-bg-card)`

### 6. Detalles específicos del spec

- **Badges**: tres variantes (`edtech` azul, `reward` ámbar, `done` emerald) — agregar como variantes en `src/components/ui/badge.tsx`
- **Inputs**: focus ring azul con `box-shadow 0 0 0 3px rgba(37,99,235,0.1)` — aplicar en `src/components/ui/input.tsx`
- **Tabla de progresión XP**: filas `--bg-secondary`, label gris, valor XP ámbar bold, valor SP azul bold (en `ProgressPipeline` y dialogs relacionados)
- **Roadmap de fases** en `/academy`: línea conectora gradient emerald→ámbar→gris; fase completada emerald, activa ámbar, bloqueadas dashed gris

### 7. Memoria del proyecto

Actualizar `mem://index.md` y crear `mem://style/light-edtech-system` con la paleta + reglas (light global, dark solo en Career Tree).

## Orden de ejecución

1. Tokens (`index.css` + `tailwind.config.ts`) + memoria
2. Navbar, Footer, Hero (impacto inmediato visible en `/`)
3. Páginas públicas (Academy, Diagnostic, auth, marketing)
4. Profile + dashboards
5. Skill Tree → migrar a `--st-*` (visualmente sin cambios)
6. Pulido: badges, inputs, roadmap de fases, NotificationBell

## Notas técnicas

- No tocar lógica de negocio ni queries de Supabase.
- Mantener iconos `lucide-react`; solo cambian colores de contenedor.
- Conservar las clases `text-white` solo dentro del Skill Tree donde fondo es dark.
- Tras tokens, muchos componentes shadcn (Button, Card, Input, Tabs) heredarán automáticamente; el grueso del trabajo es quitar los inline styles dark hardcodeados.

## Riesgos

- Volumen alto de archivos (~40). Se recomienda iterar por bloque y revisar visualmente entre cada uno.
- El Skill Tree usa muchos colores literales; al migrar a `--st-*` hay que ser cuidadoso para no romper el look gaming.
