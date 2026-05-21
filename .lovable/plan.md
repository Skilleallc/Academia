## Sistema de Experiencia, Niveles y Traits

Implementación completa del sistema de progresión: tablas nuevas en Supabase, servicios de cálculo de XP/nivel, traits desbloqueables al derrotar BOSSes, UI (HUD, modales de level-up y trait, animaciones de XP) e integración con el flujo de completado de nodos existente.

### 1. Migración de base de datos (Supabase)

Una sola migración que crea:

- **`user_experience`** — `user_id` (PK→auth.users), `current_level`, `current_xp`, `total_xp_earned`, `prestige_level`. RLS: usuario solo ve/edita su propia fila. Trigger `handle_new_user` extendido para crear fila inicial automáticamente.
- **`traits`** — catálogo público (lectura para todos los autenticados). Seed con los 4 traits de Fase 1 (Identity, Vanguard, Ghost, Oracle).
- **`user_traits`** — traits desbloqueados por usuario, FK a `traits`. RLS estándar (solo dueño).
- **`xp_transactions`** — historial auditable de cada ganancia de XP con breakdown en `metadata` JSONB. RLS estándar.
- **Vista `leaderboard`** — top jugadores por nivel/XP, con count de traits y streak (usa `profiles.streak_current` ya existente, no `user_streaks` que no existe).
- **Función `initialize_user_experience`** — security definer, llamada desde trigger de signup.

Nota: NO añadimos columnas a `skill_nodes` (no existe esa tabla en este proyecto — los nodos viven en `src/data/careerTreeData.ts` como datos estáticos). Los XP por tipo de nodo se manejan en el servicio `xpCalculator.ts`.

### 2. Servicios TypeScript

- **`src/services/levelSystem.ts`** — `calculateXPForLevel`, `calculateLevelFromTotalXP` (curva 100 × 1.15^n), `calculateSkillPoints`, `LEVEL_GATES`.
- **`src/services/xpCalculator.ts`** — Tabla de recompensas por `NodeType` (`regular | boss | side_quest | challenge`), aplica bonuses (first/perfect/speed) y multiplicadores (streak/traits/synergy/prestige), devuelve breakdown legible.
- **`src/services/experienceService.ts`** — `awardXP` (calcula, actualiza `user_experience`, registra `xp_transactions`, detecta level-up), `unlockTrait`, `getUserTraits`, `calculateTraitMultipliers`, `initializeUserExperience`.

### 3. Hooks

- **`src/hooks/useUserExperience.ts`** — query a `user_experience` + nivel calculado + % progreso.
- **`src/hooks/useUserTraits.ts`** — query a `user_traits` con join a `traits`.

### 4. UI

- **`src/components/experience/XPGainAnimation.tsx`** — toast flotante con `+XP` y breakdown, auto-dismiss 3s (framer-motion ya disponible).
- **`src/components/experience/LevelUpModal.tsx`** — modal celebratorio con confetti, skill points y contenido desbloqueado.
- **`src/components/experience/TraitUnlockedModal.tsx`** — modal de trait con icono grande y descripción.
- **`src/components/experience/NodeXPBreakdown.tsx`** — card desglosando XP base + bonuses + multiplicadores, para usar en `BossModal`/`RightPanel`.
- **`src/components/tree/TreeHUD.tsx`** (actualizar) — leer de `useUserExperience` en lugar del placeholder `levelFromXp(totalXp)` actual, usando la curva real.

### 5. Integración con el flujo existente

- **`src/pages/StudyCatalog.tsx`** — donde actualmente se marca un nodo como completed (lógica de `nodeStatuses` + `user_node_progress`), llamar a `ExperienceService.awardXP` con los multiplicadores correctos. Disparar `XPGainAnimation`, y si hay level-up → `LevelUpModal`, y si es BOSS → `unlockTrait` + `TraitUnlockedModal`.
- **`src/components/tree/BossModal.tsx`** — mostrar `NodeXPBreakdown` previsualizando la recompensa antes de iniciar el reto.
- **Backfill**: la migración inserta una fila en `user_experience` para todos los `profiles` existentes, copiando `total_xp` como `total_xp_earned` para no perder progreso.

### Confirmación necesaria

La migración se enviará para tu aprobación en el próximo paso. Una vez aprobada, escribiré todo el código TypeScript en paralelo.

### Notas técnicas

- Mantener todo el texto de UI en español (regla del proyecto).
- No tocar `profiles.total_xp` directamente desde el cliente — toda escritura de XP pasa por `user_experience` vía service. (Eventualmente migrar a edge function por seguridad; por ahora RLS limita al propio usuario, igual que ya ocurre con `total_xp`.)
- `react-confetti` y `react-use` se instalarán como dependencias (no están en el proyecto).
- El `XPTester` se omite (no necesario en producción; puede pedirse después si se desea).
