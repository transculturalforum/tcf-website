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

## Follow-up: EmDash and new tools

Checked 2027-01-01. Nothing was installed or run.

### EmDash

- **What:** open-source CMS that runs as an Astro integration: admin, logins, roles, media, comments, plugins, MCP server. Cloudflare (D1 + R2 + Workers) or Node + SQLite. Editor is TipTap; bodies are stored as Portable Text JSON, not Markdown.
- **Who/when:** Cloudflare; [announced 2026-04-01](https://blog.cloudflare.com/emdash-wordpress/) as a v0.1.0 beta preview.
- **Now:** [repo](https://github.com/emdash-cms/emdash) MIT, 1.8.0 (2026-12-14), ~15,000 stars, ~360 open issues and PRs. The README calls core "stable and ready for production" (semver); first-party plugins are still 0.x.
- **Submit then approve: partly.** [Roles](https://docs.emdashcms.com/guides/authentication/): Contributor creates and edits own drafts and cannot publish; Editor (40) and Admin publish. I found **no "submit for review" status or review queue** in the docs or admin strings. Contributors can leave [editorial comments](https://docs.emdashcms.com/guides/working-with-content/) with mentions; Admin finds drafts in the content list. Editors can also publish, so "admin only" means giving nobody else the Editor role (custom roles are an [open RFC](https://github.com/emdash-cms/emdash/discussions/3717)). A Contributor cannot edit an entry once it is published or scheduled.
- **Bylines:** yes, several per entry, each with a role. Only Editor and above manage byline records.
- **Footnotes:** **not built in.** Two small third-party plugins, both MIT, 0 stars: [stijn/emdash-plugin-footnotes](https://github.com/stijn/emdash-plugin-footnotes) (toolbar button, notes beside the text on click; not on npm yet) and [gatilab/emdash-footnotes](https://github.com/gatilab/emdash-footnotes) (`[fn]...[/fn]` shortcode, sidenote mode, last push 2026-11-07).
- **Limits:** content is read live from the database, so build-time Pagefind will not index it (EmDash has its own full-text search; inference, not tested). Sandboxed plugins need the Workers **paid** plan, and the [deploy docs](https://docs.emdashcms.com/deployment/cloudflare/) say the free plan's 10 ms CPU is too small for imports/exports.

### Footnotes in Astro 7

- Work out of the box in `.md` and `.mdx`: [Sätteri](https://docs.astro.build/en/guides/markdown-content/#markdown-processors) is the default processor and GFM (with footnotes) is on. `text[^1]` then `[^1]: source`. Numbered links, list at the end with back links.
- Labels and ID prefix: install `@astrojs/markdown-satteri` and set [`satteri({ features: { gfm: { footnotes: { label, backLabel } } } })`](https://satteri.bruits.org/docs/features/).
- No built-in sidenotes. For a third column: CSS or a small script that places the same footnotes in the margin. No maintained Sätteri sidenote plugin turned up.
- Old remark/rehype plugins need `@astrojs/markdown-remark` and `unified()`. Avoid unless needed.
- TOC needs no package: `render()` returns `headings`.

### New things worth a look

| What | Licence, last push | Verdict |
|---|---|---|
| Built-in GFM footnotes and `headings` | Astro | **use now** |
| [`@astrojs/rss`](https://docs.astro.build/en/recipes/rss/) 4.0.20 | MIT | **use now** if a feed is wanted |
| [astro-og-canvas](https://github.com/delucis/astro-og-canvas) 0.13.3 (share images at build) | MIT (npm), 2027-01-01 | **later** |
| [astro-cards](https://github.com/abemedia/astro-cards) 1.0.2 (share images from Astro components) | MIT, 2026-12-30 | later, alternative; pick one |
| [Gloss theme](https://github.com/ondelva/astro-theme-gloss) (margin footnotes) | MIT, 2026-10-29 | read its CSS for the three-column layout; do not adopt |
| [astro-fourfold](https://github.com/Liyuk/astro-fourfold) (editorial theme) | MIT, 2027-01-01 | skip: design reference only |
| [satteri-plugins](https://github.com/Ashish-CodeJourney/satteri-plugins) (slug, heading links, citations) | MIT, 2026-12-15 | later, only if headings need links or BibTeX citations |
| [astro-custom-toc](https://github.com/Robot-Inventor/astro-custom-toc) | MIT, 2027-01-01 | skip: `headings` is enough |
| Reading progress packages | - | skip: a few lines of CSS scroll-driven animation |
| [Astro 7.5](https://astro.build/blog/astro-750/) collection storage, metadata | experimental | skip |

**Changed recommendation:** the EmDash spike still makes sense, but it must answer two questions first: is "draft + editorial comment" a good enough approval flow, and does a footnote plugin work. Until then, write articles as Markdown collections with GFM footnotes and approve them by pull request.

Not checked: Astro 7.2/7.3 release posts, the truncated tails of the monthly posts, EmDash hands-on.
