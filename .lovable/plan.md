## Centro de Notificaciones (sin email)

Crear un área de notificaciones en la app que muestre logros recientes y recordatorios automáticos. Sin envío de emails.

### Qué se construye

**1. Tabla `notifications` (Supabase)**
Almacena tanto logros como recordatorios en un solo lugar.
- `user_id`, `type` (`achievement` | `reminder`), `category` (ej: `level_up`, `boss_completed`, `trait_unlocked`, `streak_at_risk`, `inactivity`, `pending_boss`)
- `title`, `message`, `action_url` (opcional, ej `/study-catalog`)
- `icon` (nombre lucide), `metadata` (jsonb)
- `read_at`, `dismissed_at`, `dedupe_key` (evita duplicados)
- RLS: cada usuario sólo ve/edita las suyas. GRANTs para `authenticated` y `service_role`.

**2. Generación automática de notificaciones**

*Logros (instantáneos, server-side via DB functions existentes):*
- Al subir de nivel → trigger en `user_experience` inserta `achievement/level_up`
- Al completar boss → trigger en `user_boss_progress` (cuando `completed=true` por primera vez) inserta `achievement/boss_completed`
- Al desbloquear trait → trigger en `user_traits` inserta `achievement/trait_unlocked`
- Al completar quest → trigger en `user_node_progress` para side_quests

*Recordatorios (función `generate_reminders_for_user(_user_id)`):*
- **Inactividad 3-7 días**: si `last_activity_at` está entre 3 y 7 días → recordatorio "Tu racha te espera"
- **Racha en riesgo**: si `streak_current >= 3` y última actividad >20h → "No pierdas tu racha de X días"
- **Boss/quest pendiente**: boss desbloqueado no completado en >5 días → "Tienes un boss esperándote"
- Usa `dedupe_key` (ej `inactivity:2026-06-22`) para no spamear

La función se invocará:
- Al hacer login / cargar la app (client-side: `supabase.rpc('generate_reminders_for_user')`)
- Opcionalmente más adelante via cron, pero por ahora no hace falta

**3. UI — Campanita en Navbar**
Componente `NotificationBell.tsx` insertado en `Navbar.tsx` (junto a `UserProfileMenu`, tanto desktop como mobile):
- Icono `Bell` (lucide) con badge numérico de no leídas
- Popover con scroll, últimas 15 no descartadas
- Cada item: icono según `category`, título, mensaje, tiempo relativo ("hace 2h"), botón "Ir" (si tiene `action_url` → navega y marca como leída) y "X" (descarta)
- Botón "Marcar todas como leídas" arriba
- Estado vacío amigable ("Sin novedades por ahora")
- Realtime subscription a `notifications` para que aparezcan al instante (con cleanup en useEffect)
- Estilo coherente con el navbar oscuro (#1a1f2e) + acentos `#7EC8E3` / `#F5A623`

**4. Texto en español (es-LA)**, código en inglés. Sin email, sin push.

### Detalles técnicos

- Migración SQL: tabla + RLS + GRANTs + 4 triggers (level_up, boss, trait, side_quest) + función `generate_reminders_for_user` + `mark_notification_read(_id)` + `dismiss_notification(_id)` + `mark_all_read()`.
- Realtime: `ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;`
- Hook `useNotifications()` en `src/hooks/` que expone `notifications`, `unreadCount`, acciones y mantiene la suscripción.
- Sin cambios en rutas ni en otras páginas. Sólo se agrega la campanita.

### Fuera de alcance
- Emails (descartado por pedido).
- Notificaciones push del navegador.
- Pestaña dedicada en Perfil (sólo campanita, como pediste antes).
- Recordatorios creados manualmente por el usuario.
