## HUD de progreso inferior — Career Tree

Añadir una barra fija en la parte inferior del canvas del árbol, estilo Path of Exile, con presencia media (translúcida con blur, no domina al mapa pero da contexto constante).

### Qué se muestra (de izquierda a derecha)

1. **Fase actual** — chip con color de fase (ej. `FASE 1 · CORE`).
2. **Nivel + XP** — número grande de nivel + barra de progreso fina hacia el siguiente nivel, con XP actual/total debajo en tipografía mono.
3. **Racha** — icono de llama + días consecutivos.
4. **Paths completados** — `X / Y paths` de la fase actual, con mini barra de progreso.
5. **BOSS activo / siguiente** — si hay un BOSS disponible, mostrar nombre y CTA pequeño "Enfrentar" que abre el `BossModal`. Si no, mostrar el próximo nodo recomendado.

### Estilo visual (intensidad 3/5)

- Posición: `absolute bottom-0 left-0 right-0`, altura ~56px en desktop, ~48px en mobile.
- Fondo: `rgba(8,8,15,0.78)` con `backdrop-filter: blur(12px)`.
- Borde superior: `1px solid rgba(255,255,255,0.06)` + glow sutil del color de la fase actual.
- Tipografía: Syne 700 uppercase para labels, mono para números.
- Separadores verticales finos entre secciones (`rgba(255,255,255,0.05)`).
- Sin sombra dura; debe sentirse como overlay translúcido sobre el canvas, no como footer sólido.

### Implementación

**Nuevo componente:** `src/components/tree/TreeHUD.tsx`

Props:
```ts
{
  currentPhase: number;
  totalXp: number;
  streak: number;
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  onEngageBoss: (node: TreeNode) => void;
}
```

Lógica interna:
- Calcular nivel desde `totalXp` (reutilizar fórmula existente si la hay en `dimensionScoreService` o `careerTreeData`; si no, usar `level = floor(sqrt(totalXp / 100))` como placeholder y dejar TODO).
- Calcular paths completados de la fase actual filtrando `ALL_PATHS` por `phase === currentPhase` y contando los que tienen `nodeStatuses[bossId] === "completed"`.
- Encontrar BOSS activo: primer `path.bossId` con status `"available"` en la fase actual.

**Integración en `StudyCatalog.tsx`:**

Insertar el componente dentro del div del canvas (línea ~1094, antes del cierre), después de los zoom controls y minimap, para que quede como overlay sobre el árbol pero no tape el panel derecho:

```tsx
<TreeHUD
  currentPhase={currentPhase}
  totalXp={(profile?.total_xp as number) ?? 0}
  streak={(profile?.streak_current as number) ?? 0}
  nodeStatuses={nodeStatuses}
  unlockedPhases={unlockedPhases}
  onEngageBoss={(node) => setBossModalNode(node)}
/>
```

Ajustar el minimap (`bottom-4`) a `bottom-20` para que no se solape con el HUD en desktop.

### Notas

- Mobile: ocultar la sección de "BOSS activo / siguiente" si no cabe, mantener solo Fase + Nivel/XP + Racha.
- No tocar lógica de progresión ni queries de Supabase; el HUD solo lee props ya disponibles en `StudyCatalog`.
- Todo el texto en español.
