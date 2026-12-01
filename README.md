# Lilland Systems

Digital agency portfolio — Phases 1–2 (branding, agency site, settings page).

## Run

    npm install
    npm run dev

Open http://localhost:3000

## Routes

- /              Home
- /services      Five core services
- /portfolio     All five demo projects
- /pricing       One-time and recurring packages
- /about         Mission, vision, approach
- /contact       Demo contact form
- /settings      Live preferences panel (theme, accent, text size, motion)

## Settings page

Settings are stored in `localStorage` under `lilland:settings` and applied via
`data-theme`, `data-accent`, `data-fontsize`, and `data-reduce-motion`
attributes on `<html>`. A tiny inline script (`components/theme-script.tsx`)
applies them before paint to avoid a flash of incorrect theme.

## Status

| Phase | Status |
|---|---|
| 1  Branding & architecture | ✅ Complete |
| 2  Agency website + Settings | ✅ Complete |
| 3  Salon demo               | ⬜ Pending |
| 4  Restaurant demo          | ⬜ Pending |
| 5  Cleaning demo            | ⬜ Pending |
| 6  AI chatbot engine        | ⬜ Pending |
| 7  Analytics dashboard      | ⬜ Pending |
| 8  Integration              | ⬜ Pending |
| 9  Testing & deployment     | ⬜ Pending |
| 10 Sales materials          | ⬜ Pending |

## Notes

- Demo projects are clearly labelled; no fictional business is presented as a real client.
- Testimonials on the home page are marked as sample data.
- The contact form is a demo — it does not send or store submissions.
- The settings page is a live, working preferences panel demonstrating capability.
