# Stack options (researched 2027-01-01)

Versions are the npm `latest` on this date. All are free and open source; Cloudflare services are free tiers of a hosted product. Nothing was installed or run. Baseline: `docs/specs/later.md`, `web/package.json`.

## Recommendation

1. **Now (static site):** Astro content collections, plus Sveltia CMS only if a non-developer needs to edit before logins exist.
2. **Before building R2:** run the EmDash spike (ticket 19) first. EmDash is now stable and covers editor, logins, roles, admin and comments. If it passes, most of tickets 21-25 and several libraries below are not needed.
3. **Only if EmDash fails:** Better Auth + Drizzle + D1 + Plate, own comments.

## Content and editor

| What | Plain words | Where | When | Why |
|---|---|---|---|---|
| Astro content collections (built in) | typed folders of articles, checked at build | articles, religions, cultures, events | **now** | Already the plan; data is JSON in `web/src/content` today. Static HTML, Pagefind works |
| [Sveltia CMS](https://github.com/sveltia/sveltia-cms) 5.30.0, MIT | free web form that saves to Git | staff editing content at `/admin` | **now, only if needed** | No database. Editors need GitHub accounts, so not for public submissions |
| [Keystatic](https://github.com/Thinkmill/keystatic) `@keystatic/astro` 6.0.0 | same idea, configured in code | same | skip | `@keystatic/astro` supports Astro 7, but needs a server route for GitHub mode; one git CMS is enough |
| [EmDash](https://github.com/emdash-cms/emdash) 1.8.0, MIT ([docs](https://docs.emdashcms.com/)) | CMS built for Astro, database-backed, on Workers + D1 + R2 | articles, logins, admin, comments | **later: spike first** | Stable, adds to an existing Astro site, uses live content collections. Check: can a public member submit for review, does its admin clash with the design rules, is its comment moderation enough |
| [Plate](https://platejs.org/docs/installation/plate-ui) `platejs` 53.6.8 | rich text editor whose buttons are shadcn code you own | article writing | later, if no EmDash | Fits shadcn. **Unverified:** that its components work on the UI SDK base (the spec says so; the install page does not say). Try one before committing |
| Tiptap 3.35.4 / Lexical 0.54.0 | other editor engines | same | skip (fallback: Tiptap) | You would build the toolbar yourself |

## Accounts, data, comments, analytics

| What | Plain words | Where | When | Why |
|---|---|---|---|---|
| [`@astrojs/cloudflare`](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) 15.0.1 | runs Astro server code on Workers | forms, logins | later (first server route) | A purely static deploy does not need it |
| D1 + [Drizzle](https://orm.drizzle.team/) 0.45.4 | Cloudflare's SQLite, and typed queries for it | users, drafts, comments, form copies | later | D1 full-text search covers user content |
| [Better Auth](https://better-auth.com/docs/concepts/database) 1.7.32 | login library you host, with roles via its admin plugin | accounts | later, if no EmDash | Takes a D1 binding directly; with Drizzle, migrate with Drizzle's tool |
| Own comments table + Turnstile | a form and a list | articles, dialogue | later, if no EmDash | Same users, same moderation queue. Small to build |
| [giscus](https://giscus.app/) | comments stored in GitHub Discussions | - | skip | Readers would need GitHub accounts |
| Other comment servers (Remark42, Comentario, small Workers projects) | separate comment app | - | skip | Second login and second moderation place. Their maintenance was not checked |
| [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/about/) | free visit counts, no personal data (not open source) | all pages | later, with hosting | `privacy.html` promises no analytics: update it first |

## Calendar, donations

- Calendar: **skip a calendar library** (FullCalendar 7.2.0). The list with tabs works. Later, if people want "add to my calendar", generate `.ics` files with [`ics`](https://github.com/adamgibbons/ics) 3.14.1.
- Donations: keep the Zeffy link and Zelle address. **Add nothing.**

## TanStack ([list](https://tanstack.com/libraries))

| Library | Where | When | Why |
|---|---|---|---|
| Form, Table, Store, Pacer (beta), Hotkeys | already in | keep | Have jobs. Pacer also does draft autosave later |
| Devtools (alpha) | development | keep | Already a dev dependency |
| Query 5.109.0 | comments, drafts, moderation queue | later | Caching, retry, optimistic approve. Not needed for static pages or with EmDash's admin |
| Router 1.172.1 | custom `/admin` app | later, only if no EmDash | A few admin screens can also be plain Astro pages: start there |
| Virtual 3.15.7 | very long admin lists | skip for now | Paginate first. Never on articles (hurts search and SEO) |
| DB 1.0.0-rc | live local copy of server data | **skip** (the spec says later) | Query's optimistic updates cover approve/reject at this size |
| Charts 1.7.2 | dashboard graphs | skip for now | A few numbers do not need a chart |
| Markdown 1.2.5 | render comments | later, only if comments allow formatting | Plain text is safer and needs nothing |
| Start 1.170.3 | - | skip | Replaces Astro |
| Ranger 0.0.5 | range sliders | skip | No slider here; shadcn has one |
| AI, Highlight, Redact, Config, CLI, Intent, Oracles | - | skip | No job on this site (Intent is optional agent tooling) |

## Not checked

Plate on UI SDK; EmDash's public submission workflow and resource needs on Workers (free or paid plan); Sveltia login setup on Cloudflare; real bundle sizes.
