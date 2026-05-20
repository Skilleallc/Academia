# Plan: Descongestionar mapa + Vista Clásica

## Objetivo 1 — Descongestionar el centro del mapa

Editar `src/data/careerTreeData.ts` para aumentar el espaciado entre nodos sin tocar IDs, requires ni lógica.

**Constantes nuevas (al inicio del archivo):**
- `PHASE_VSPACING = 140` (separación vertical entre nodos de Fase 0, antes 70)
- `P1_RADIAL_SPACING = 160` (separación radial Fase 1, antes 80)
- `P2_RADIAL_SPACING = 160` (separación radial Fase 2)
- Aumentar `bossDist` a `7 * spacing` para empujar bosses más afuera
- Separación angular adicional entre paths (offsets de ±10°) para que los 4 brazos no se crucen visualmente

**Posiciones afectadas:**
- Fase 0 nodos (`hub-0`, `0-1`, `0-2`, `0-3`, `boss-0`): re-espaciar en eje Y usando el nuevo `PHASE_VSPACING`.
- `createP1Nodes`: usar `P1_RADIAL_SPACING`.
- `createP2Nodes` (función equivalente Fase 2): usar `P2_RADIAL_SPACING`.
- `PHASE1_HUB` y `PHASE2_HUB`: mantener centrados, ajustar `y` para acomodar nuevo espaciado.
- Ampliar canvas en `StudyCatalog.tsx`: `CANVAS_W = 1800`, `CANVAS_H = 2000`, `CENTER_Y = 600`.

**Reducir nodos centrales (en el SVG render de `StudyCatalog.tsx`):**
- Radio de nodos con `phase === 0` o `type === "phase_hub"`: de 30 → 24.
- Texto interno: de 12px → 10px.

**Labels solo en hover:**
- En el bloque que renderiza el `<text>` con el título debajo del nodo, agregar `opacity` controlado por `hoveredNode === node.id ? 1 : 0` con transición CSS (`transition: opacity 200ms`). Mantener labels permanentes solo para BOSS y phase_hub.

## Objetivo 2 — Vista Clásica con toggle

**Archivos nuevos:**

1. `src/components/tree/ViewToggle.tsx`
   - Usa `Switch` + `Label` de shadcn (ambos ya existen, ver `src/components/ui/switch.tsx` y `label.tsx`).
   - Props: `isClassicView: boolean`, `onToggle: (v: boolean) => void`.
   - Layout: chip sticky arriba-centro con íconos `Map` / `List` de lucide-react.

2. `src/components/tree/ClassicView.tsx`
   - Props: `nodeStatuses`, `onNodeClick(node)`, `unlockedPhases`.
   - Deriva los 4 paths de Fase 1 desde `ALL_PATHS.filter(p => p.phase === 1)` y los nodos vía `NODE_MAP`.
   - Renderiza 4 cards verticales, una por path, con:
     - Header con gradiente usando `PATH_COLORS[pathId]` (rose/cyan/violet/emerald via tailwind classes mapeadas).
     - `Progress` bar con `completed/total`.
     - Lista de nodos: ícono de estado (`CheckCircle2` / `Lock` / `Circle`), número + título, badge "BOSS" si `type === "boss"`, badge XP si disponible.
     - Click en nodo desbloqueado → `onNodeClick(node)`.
   - Usa tokens semánticos / clases tailwind existentes; sin colores hardcoded fuera del header gradient.

**Integración en `src/pages/StudyCatalog.tsx`:**
- Nuevo state: `const [isClassicView, setIsClassicView] = useState(false);`
- Renderizar `<ViewToggle>` siempre, encima del canvas, en posición sticky top.
- Si `isClassicView`: ocultar `SkillTreeSidebar`, ocultar canvas SVG + HUD + zoom controls, montar `<ClassicView>` con scroll vertical.
- `RightPanel` (overlay con `selectedNode`) permanece igual y funciona en ambas vistas.
- Handler `handleNodeClick(node)` ya existente se pasa a `ClassicView` sin cambios — misma lógica de XP/BOSS/traits porque todo va vía `selectedNode` → `RightPanel` → `BossModal` / `onNodeCompleted`.

**Sin cambios de backend / lógica:**
- No se toca `dimensionScoreService`, `experienceService`, hooks de progreso ni Supabase.
- No se duplican fetches: `nodeStatuses` y `unlockedPhases` ya están en el state de `StudyCatalog` y se pasan por props.

## Archivos modificados
- `src/data/careerTreeData.ts` (constantes de espaciado + posiciones)
- `src/pages/StudyCatalog.tsx` (canvas size, tamaño nodos centrales, labels en hover, toggle + render condicional)

## Archivos nuevos
- `src/components/tree/ViewToggle.tsx`
- `src/components/tree/ClassicView.tsx`

## Orden de implementación
1. Espaciado + canvas + tamaño nodos centrales + labels en hover (verificar visualmente).
2. `ViewToggle` + `ClassicView` + integración condicional en `StudyCatalog`.
