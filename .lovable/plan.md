# Mapa más legible + Vista Clásica (toggle)

## Objetivo 1 — Mejorar legibilidad del canvas central

El centro hoy se ve "apagado" por una combinación de capas que reducen contraste y borran detalle.

### Causas detectadas en `src/pages/StudyCatalog.tsx`

1. **Viñeta agresiva**: `radial-gradient(... transparent 30%, rgba(0,0,0,0.85) 100%)` oscurece más del 50% del área visible.
2. **Fondo casi negro** (`#050508`) + grid pattern a `rgba(148,163,184,0.05)` → invisible.
3. **Conexiones**: color base `#1A1A2E` con opacidad 0.3 — los caminos no se distinguen entre nodos no completados.
4. **Nodos locked**: fill `#0A0A14` sobre fondo `#050508`, sin halo → desaparecen.
5. **Labels pequeños** (fontSize 12) y color tenue (`rgba(232,232,240,0.8)`).
6. **Partículas flotantes 15** + glows ambientes 400px por fase + viñeta + grid → ruido visual encima del contenido.

### Cambios

**Canvas (`StudyCatalog.tsx`)**
- Cambiar fondo de pantalla a un slate oscuro con más contraste: `#0B1220` (en vez de `#050508`), gradiente sutil radial al centro `from #142036 → #0B1220`.
- Subir grid pattern de `0.05` → `0.09` opacity y bajar tamaño a `40px`.
- Suavizar viñeta: `transparent 55%` y borde `rgba(0,0,0,0.55)` (en vez de 30% / 0.85).
- Reducir partículas flotantes de 15 → 6 y bajar opacity 0.18 → 0.12.
- Reducir blur de glows ambientes de `60px` → `40px` y opacity `0.06` → `0.08` para que aporten color sin "lavar".

**Nodos (`renderNode`)**
- Locked: fill `#141B2E`, stroke `rgba(148,163,184,0.35)` (slate-400/35) — visible contra fondo.
- Available: subir alpha del fill `0.15` → `0.22` y stroke `0.7` → `0.95`. Glow base `8px` → `12px`.
- Completed: subir alpha fill `0.30` → `0.40`; mantener glow.
- Aumentar radio de standard `16` → `18`, keystone `22` → `24`.
- Iconos: subir fontSize y usar `#E2E8F0` (en vez de `#666`) para locked/available.
- Labels (keystone/phase_hub): fontSize +2 y agregar `paint-order: stroke` con stroke `rgba(0,0,0,0.6)` 3px para halo legible.

**Conexiones (`renderConnections`)**
- Base locked→locked: `rgba(148,163,184,0.25)` con dashArray `5 6` (en vez de `#1A1A2E`/0.3).
- completed→available: subir alpha `0.6` → `0.85` y strokeWidth `1.5` → `2`.
- completed→completed: strokeWidth `2` → `2.5`.

**Zoom**
- Subir `INITIAL_ZOOM` desktop de `0.85` → `1.0` y `MIN_ZOOM` desktop `0.85` → `0.7` para encuadre inicial más cercano y útil.

---

## Objetivo 2 — Vista Clásica (toggle)

Agregar un switch que alterna entre **Vista Mapa** (actual RPG) y **Vista Clásica** (estilo Coursera/lista por path). **Solo visual** — toda la lógica (Supabase, XP, traits, BOSS, niveles) queda intacta.

### Contrato

Ambas vistas comparten exactamente:
- Mismo state: `nodeStatuses`, `unlockedPhases`, `profile`, `pathFilters`, `selectedNode`, `bossModalNode`.
- Mismos handlers: `handleNodeClick`, `handleCompleteNode`, `getMissingRequirements`, `setBossModalNode`.
- Mismo panel de detalle: `RightPanel` (desktop) y `renderMobileDrawer` (mobile).
- Mismos modales: `BossModal`, `XPGainAnimation`, `LevelUpModal`, `TraitUnlockedModal`.

### UI del toggle

- Posición: en la `SkillTreeSidebar` (parte superior, debajo del header "Mi Mapa"), y duplicado en la barra mobile de paths para acceso responsive.
- Componente: `Switch` de shadcn con labels "Mapa" / "Clásica" (íconos `Map` / `LayoutList` de lucide).
- Persistencia: `localStorage` key `skillea_tree_view` (`"map" | "classic"`), default `"map"`.

### Componente nuevo: `src/components/tree/ClassicTreeView.tsx`

Recibe por props (NO duplica lógica):
```ts
interface ClassicTreeViewProps {
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  pathFilters: Record<PathId, boolean>;
  chosenClass: ClassChoice | null;
  onNodeClick: (node: TreeNode) => void;
  onEngageBoss: (node: TreeNode) => void;
  hoveredNode: string | null;
  setHoveredNode: (id: string | null) => void;
}
```

Layout:
- Scroll vertical, fondo blanco/slate-50 (corporativo Coursera-style).
- Agrupado por **Fase** (collapsible cards) → dentro por **Path** (sección con color de path).
- Cada path muestra una barra de progreso `completados/total`.
- Cada nodo se renderiza como **fila/card horizontal**:
  - Icono según `activityType` (Video / Quiz / BookOpen / PenLine / Swords para boss).
  - Título + descripción corta + chip XP + chip estado (Locked/Disponible/Completado).
  - Click → `onNodeClick(node)` (mismo handler que el mapa).
  - Locked: opacity 60%, ícono `Lock`, no clickeable o muestra requisitos en tooltip.
  - Boss: card destacada con borde amber y botón "Enfrentar" → `onEngageBoss`.
- Filtros de path del sidebar siguen aplicando.

### Cambios en `StudyCatalog.tsx`

1. Nuevo state: `const [viewMode, setViewMode] = useState<"map"|"classic">(() => (localStorage.getItem("skillea_tree_view") as any) ?? "map");`
2. Effect para persistir.
3. En el área CENTER del canvas, renderizar condicional:
   ```tsx
   {viewMode === "map" ? <CanvasMapa ... /> : <ClassicTreeView ... />}
   ```
4. En vista clásica: ocultar minimap, zoom controls y partículas (no aplican).
5. `RightPanel` y `renderMobileDrawer` se mantienen igual — funcionan idénticos.

### Cambios en `SkillTreeSidebar.tsx`

Agregar prop `viewMode` / `onChangeView` y render del Switch arriba.

---

## Archivos tocados

- `src/pages/StudyCatalog.tsx` — ajustes visuales del canvas + toggle viewMode + render condicional.
- `src/components/tree/SkillTreeSidebar.tsx` — switch Mapa/Clásica.
- `src/components/tree/ClassicTreeView.tsx` — **nuevo**, vista lista agrupada por fase/path.
- `src/index.css` — sin cambios estructurales (quizá un keyframe `pulse-soft` para nodos available en vista clásica).

## Lo que NO cambia

- Esquema DB, servicios (`experienceService`, `dimensionScoreService`), hooks (`useUserExperience`, `useUserTraits`), modales, `BossModal`, `RightPanel`, lógica de XP/traits/niveles.
