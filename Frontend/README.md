# AlgoTracker — Frontend

React + Vite + Tailwind frontend built against the `com.backend` Spring Boot API
(`Project/` in your upload) — DTOs, field names, and endpoint paths were read
directly from your controllers/DTOs/entities, not guessed.

## Run it

```bash
npm install
cp .env.example .env      # edit VITE_API_BASE_URL if your backend isn't on :8080
npm run dev
```

Start the Spring Boot app too (`mvn spring-boot:run`, port 8080 by default) —
CORS is already open (`allowedOriginPatterns: *`) in your `SecurityConfig`, so
no backend changes are needed to talk to it locally.

To create a first ADMIN account: register a normal user via the UI, then flip
their `role` to `ADMIN` directly in the `users` table (there's no promote-to-admin
UI, since the backend has no endpoint for it — see "Known gaps" below).

## Pages

Landing, Auth (login/register), Dashboard, DSA Sheets (directory + interactive
problem table), All Problems, My Notes, Profile, Interview Experiences,
About, Contact, and an Admin Panel (Overview, Manage Problems, Manage Sheets +
problem linker, User Management). Dark/light theme toggle, toasts, skeleton
loaders, and empty states are wired throughout per the design brief.

## Known gaps vs. the design brief (backend-side, not a frontend bug)

The UI is built to *degrade gracefully* around these — each spot has an inline
note in the code (and often in the UI itself) — but they're worth fixing on the
backend if you want the full spec:

1. **No `/api/users/me` endpoint.** The JWT only carries `email` + `role`, not
   the numeric user id, and `GET /api/users/{id}` requires you to already know
   the id. The frontend caches the id returned at registration; if someone logs
   in on a new device/browser it can't resolve their id automatically and shows
   a "link your account" fallback on the Profile page. **Fix:** add a
   `GET /api/users/me` that reads the email out of the security context.
2. **`ProgressStatus` enum only has `SOLVED`/`UNSOLVED`**, but the brief wants a
   `REVISIT` status too. Implemented as a local (per-browser) flag layered on
   top of real progress rather than a fake backend call.
3. **No bookmark/star field on `Problem` or `UserProblemProgress`.** Starring is
   local-only (per browser) right now.
4. **`Note` has no relation to `Problem` or `User`.** "Notes" is really a
   global note board on your backend. The per-problem notes modal fakes the
   link with a local `problemId → noteId` map; the standalone "My Notes" page
   shows the real global list.
5. **No social/bio/avatar columns on `User`.** GitHub/LeetCode/Codeforces/
   LinkedIn/resume links and bio are stored in `localStorage`, keyed by email.
   Only `name` and `email` actually save to the backend via `PUT /api/users/{id}`.
6. **No password-change endpoint**, so that section from the brief was omitted
   rather than faked.
7. **`UpdateUserRequest` has no `role` field**, so the Admin → Users role
   switcher from the brief isn't wired up (would silently no-op). Add a `role`
   field there to enable it — the frontend has a ready-made `<select>` you can
   drop in once it exists.
8. **No daily-activity log**, so the Dashboard heatmap is illustrative
   placeholder data, not derived from real solve dates.
9. **No `topic`/tag field on `Problem`**, so per-topic hashtag filtering from
   the brief was left out rather than invented.
10. **Contact form has no backend endpoint** — it currently just shows a
    success toast locally.

None of these block using the app day-to-day; they're flagged so you know
exactly what's real vs. cosmetic before demoing or shipping it.
