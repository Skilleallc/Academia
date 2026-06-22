# Rediseño del Skill Tree — Plan

Tu spec propone un sistema de nodos completamente nuevo (IDs `I-1`, `V-BOSS`, `S-1`…`S-7`, atributos `PR/MP/CO/EJ/VE/LI/AD/IS/PC`) que **no coincide** con el modelo actual del backend (`node_catalog` usa IDs como `boss-0`, `boss-1i`; los deltas usan `dim_market_readiness` etc., y las funciones `complete_boss` / `award_xp` están atadas a esos IDs y a phases 0/1/2/3).

Antes de implementar necesito decidir cómo conviven los dos mundos. Te propongo el enfoque más rápido y seguro:

## Enfoque recomendado: capa visual nueva sobre datos nuevos (frontend-only)

1. **Datos**: agrego un archivo `src/data/radialTreeData.ts` con los 28 nodos del spec (F0, I-1…I-BOSS, V-1…V-BOSS, G-1…G-BOSS, O-1…O-BOSS, S-1…S-7), íconos Lucide, posiciones radiales, atributos, requires, color por path/tipo. No tocamos `node_catalog` ni las funciones SQL existentes — el progreso en este árbol se guarda en `localStorage` por ahora (mock) y luego migramos a Supabase cuando definamos el modelo.
2. **Nueva vista** `src/components/tree/RadialTreeView.tsx` que reemplaza a `ClassicTreeView` dentro de `StudyCatalog.tsx`. Implementa:
   - Canvas SVG centrado, fondo `#F8FAFC` con grid de puntos, zonas suaves por cuadrante, anillos dashed FASE 1 / FASE 2.
   - Nodos por tipo (normal, notable ⭐, boss hexagonal 👑, secret 🔮, F0 dorado central, completado ✓) con los estilos exactos del spec.
   - Ícono Lucide por nodo según el mapeo que diste.
   - Conexiones SVG con estados: base (gris dashed), activa (animada), completada (sólida color path), cross-path (gradient hacia secretos).
   - 3 estados de nodos secretos: invisible / visible-locked (`?`) / unlocked.
3. **Tooltip al hover**: componente `NodeTooltip` con header (icono+nombre+tipo), descripción, barras de atributos +N, sección de trait si es BOSS, sección de requisitos si es secret, footer XP/tiempo.
4. **XP / Nivel bar**: barra fija bottom del canvas (no global) con nivel, XP actual/siguiente, nodos completados, secretos desbloqueados, racha. Conectada a `useUserExperience` real para nivel/XP, y mocks locales para nodos/secretos hasta migrar backend.
5. **Pan & zoom**: mantengo el wrapper de pan/zoom actual.

## Lo que NO toco

- `node_catalog`, `user_node_progress`, `user_boss_progress`, `complete_boss`, `award_xp`, `_apply_dimension_deltas`. El sistema viejo sigue funcionando para diagnostic / experiencia / dimensiones.
- El sidebar (`SkillTreeSidebar`, `LeftPanel`, `RightPanel`) — los dejo o los oculto si me confirmás. Recomiendo ocultarlos en la vista nueva para que respire.

## Decisiones que necesito de vos

1. **Persistencia de progreso del nuevo árbol**: ¿OK con `localStorage` ahora (rápido, demo-ready) y migración a una tabla `nodes` + `user_node_unlocks` después? ¿O hago la migración SQL completa ahora (table `nodes` + grants + RLS + insert de los 28 nodos + función `complete_radial_node`)?
2. **Sidebar / panels**: ¿los oculto en la nueva vista, o los mantengo?
3. **Atributos PR/MP/CO/…**: ¿son solo visuales en el tooltip por ahora, o querés que sumen a alguna tabla de stats real?

Decime 1/2/3 y arranco. Si querés que asuma defaults (localStorage, ocultar sidebar, atributos solo visuales) decime "go con defaults".
