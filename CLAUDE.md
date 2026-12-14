# Social Freedom — project memory

Read this before changing anything in this repository.

## What it is
A mobile web app (installable on iPhone via Safari > Share > Add to Home Screen) that builds social and dating confidence through **5 approach missions a day** over a ~6-month program. Owner: Simon (GitHub `simonsechet-dev`). Live at https://simonsechet-dev.github.io/social-freedom/ (GitHub Pages, branch `main`, root). The repo must stay **public** (free GitHub Pages).

## Product decisions (approved — don't change unless asked)
- **English only** in the UI.
- **Design:** beige background `#f5ead8`, cream cards `#fbf4e8`, sand `#ebddc5`, ink `#201e1d`, muted `#645c50`, sage accent `#56633f` (soft `rgba(114,129,87,.18)`). Newsreader (headings, serif) + Geist (body). Big serif mission title, rounded cards, pill buttons, decorative soft circles top-right. Tagline: "Less fear. More connection."
- **Today screen = one mission at a time** (layout "1b"): row of 5 circles, mission title, "Say it like this" opener, tip, "How did you handle it?" 1–5 score (Froze → Nailed it), Mission done / Swap mission / Not today. After done: congratulation card; score ≤3 asks "What got in the way?" (7 obstacles) and shows advice; score ≥4 shows level advice. Advice has three lenses: Mindset (psychology), Technique (coaching), Philosophy. Original writing only — never quote or impersonate real coaches/authors.
- **Level test** (8 questions) at first launch sets level 1–6; retake in Settings.
- **Adaptive levels:** level up after 10 missions scored ≥4 at current level (min 7 days) or after 30 days; low average (≤2.2 over 8+) mixes in easier missions. Program levels: Warm-up, Opening, Direct, Connection, Closing, Freedom (`SF_PROGRAM` in missions.js).
- Missions should stay respectful: approach from the front, read signals, leave gracefully, accept a no.

## Files
- `index.html` — the whole app: a Claude Design component (`<script type="text/x-dc">` template + `class Component` logic) rendered by `support.js` (Claude Design runtime, React 18). Tabs: Today, Crew, Journey, Journal, Learn, Coach; Settings overlay. Older non-mission features (challenges, phases, journal) come from the original v1 app.
- `support.js` — Claude Design runtime. Don't edit. React is served from `vendor/` via `window.__resources` (no CDN needed).
- `sf-data.js` — original v1 data (phases, challenges, lessons, strings FR/EN).
- `missions.js` — `SF_PROGRAM` (6 levels × 4 weekly focuses) and `SF_MISSIONS` (75 missions: level, where, title, say, tip).
- `coach.js` — `SF_ASSESS` (8 questions), `SF_ASSESS_AREAS`, `SF_COACH` (obstacle and success advice).
- `sb.js` — accounts, sync, Crew (community) and push via Supabase (`window.SF_SB`). Guarded against running twice (the runtime can re-run head scripts). Backend details: `supabase/README.md`.
- `vendor/supabase.js` — Supabase client (UMD).
- `sw.js` — service worker: opens from cache, refreshes in background. **Bump `VERSION` on every release** or phones keep the old files.
- `manifest.json`, `icon-*.png` — home-screen install.

## Data
Signed-in users: the whole object syncs to Supabase `app_state` (last write wins) and today's score goes to `daily_scores` for the Crew tab. Signed-out users (or "Skip"): stored only on the device. Stored per device in `localStorage` key `sf.v2` (falls back to reading `sf.v1`). Main fields: `profile`, `onboarded`, `startDate`, `days[YYYY-MM-DD].missions[] {mid, status open|done|skipped, rating, ob}`, `mp {level, since, assessed, answers, levelUp}`. Settings has Export/Import (JSON backup). Keep keys and ids stable so saved data still loads.

## Releasing
1. Edit, then test in a 390×844 headless Chrome (full flow: level test → mission → score → advice), with no console errors.
2. Bump `VERSION` in `sw.js`.
3. Add a line to `CHANGELOG.md`.
4. Commit and push to `main`; Pages redeploys in ~1 minute.

## Roadmap (agreed Dec 2026)
1. ✅ Faster launch: local React, cache-first service worker.
2. ✅ Accounts (first name, email, password) + sync across devices (Supabase, row-level security).
3. ✅ **Crew tab** (community): groups with invite code/link, today's score per person, week total; evening notification with the crew's scores.
4. ✅ Morning notification (web push, iOS 16.4+ home-screen apps), times set in Settings.
5. ✅ Openers use the user's first name (`{name}` in missions.js).
Next ideas: reactions/cheers on a friend's score, streaks, weekly crew recap.
6. Later: rebuild without the Claude Design runtime if it limits auth/community work.
