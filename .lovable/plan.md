## Objetivo

Reducir la congestión visual en el centro del Skill Tree eliminando halos grandes, anillos giratorios y partículas en nodos completados. Adoptar el tratamiento "Subtle celestial": nodo sólido sutil, borde definido del color de su ruta y check legible, sin glow externo ni movimiento.

## Cambios en `src/pages/StudyCatalog.tsx`

### 1. Nodos normales completados (≈ líneas 415–420)
- Eliminar `glowFilter` (vacío `""`) → sin `drop-shadow`.
- Mantener: `fill = hexToRgba(pathColor, 0.18)`, `stroke = pathColor`, `strokeW = 1.75`.
- Resultado: nodo con borde limpio y relleno tenue, sin halo.

### 2. Nodos BOSS completados (≈ líneas 438–442)
- Eliminar `glowFilter` (vacío `""`).
- `stroke = #FFD700` con `strokeW = 2`, `fill = url(#bossGradDone)` se mantiene.

### 3. Eliminar anillo exterior giratorio en BOSS completados (líneas 456–474)
- Quitar el `<circle r=34>` con `<animateTransform>` cuando `status === "completed"`.
- Mantenerlo solo para `status === "available"` (sin animación, opacidad baja) o eliminarlo del todo para completed.

### 4. Eliminar partículas orbitando en BOSS completados (líneas 507–517)
- Borrar el bloque `{status === "completed" && Array.from({ length: 3 })...}` completo.
- Las partículas de `available` se conservan tal cual.

### 5. Revisar pulsos/halos en nodos del nodo raíz, keystone y phase_hub completados
- Buscar en el archivo cualquier `<animate>`, `<animateTransform>` o `drop-shadow` aplicado cuando `status === "completed"` para keystones, phase hubs y nodo identity.
- Reemplazar `glowFilter` por `""` y eliminar elementos animados asociados a completed. Mantener intactos los estados `available` (que sí deben llamar la atención).

### 6. Check de completado
- Verificar que el `<text>` o `<path>` del check siga visible con color `#fff` o `pathColor` claro y `font-weight` legible sobre el nuevo fill más opaco.

## Lo que NO cambia

- Layout del árbol, posiciones, paths, colores por ruta, lógica de progresión.
- Estados `available` (mantienen su glow y pulso para guiar al usuario).
- Estados `locked` (sin cambios).
- Líneas de conexión entre nodos.
- Tamaños de nodos (`r`).

## Resultado esperado

Los nodos completados quedan como "runas grabadas activadas": silueta clara, borde del color de su ruta, check visible y cero animación ni halo. El ojo se enfoca en los nodos `available` (que aún brillan) y el mapa central deja de saturarse.
