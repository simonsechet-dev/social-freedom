# Supabase backend (project `social-freedom`, ref `tqnenowqgrzezknvzsxo`, region ap-southeast-2)

Managed from Claude through the Supabase connector. Migrations applied (see `list_migrations`):
`core_schema`, `notifications_support`, `hourly_push_job`, `harden_helper_functions`, `grant_table_access`.

## Tables (public, all with row-level security)
- `profiles` (id = auth user, display_name) — readable by yourself and your group mates.
- `app_state` (user_id, data jsonb, updated_at) — the whole app data, private to its owner. Last write wins.
- `groups` (name, invite_code) + `group_members` — read only if you are a member. Join/create via RPC `join_group(code)` / `create_group(group_name)`.
- `daily_scores` (user_id, day, done, total, avg_rating, level) — readable by group mates.
- `push_subscriptions` (endpoint, keys, tz, morning/evening hour) — private.

Private schema `private`: `kv` (VAPID keys, cron key), helpers `is_member`, `is_group_mate`, `handle_new_user` (creates the profile on sign-up).

## Notifications
Edge Function `push` (source: `functions/push/index.ts`, verify_jwt off, checks its own keys):
- `GET ?vapid=1` → public VAPID key (generated on first call, stored in `private.kv`)
- `POST {action:"test"}` with the user's JWT → test notification
- `POST {action:"cron"}` with `x-cron-key` → called every hour by pg_cron job `social-freedom-push`; sends the morning reminder and the evening crew digest at each subscriber's chosen local hour.

## Client
`sb.js` (window.SF_SB) with the publishable key (safe to ship). Supabase client: `vendor/supabase.js` (@supabase/supabase-js 2.49.4 UMD).
