# Parked for later: Cloudflare, forms and community

Dated 2027-01-01. Parked: not being built now. Current work is in [ui-prototype.md](ui-prototype.md).

## 1. Goal

Rebuild https://transculturalforum.org as a designed, themeable site on Cloudflare, then add a community: accounts, comments and user-written articles.

Two releases:

- **R1, the remake:** same words, same addresses, new design. No accounts.
- **R2, the community:** accounts, comments, editor, moderation.

R1 ships before R2 starts. Do not change copy in R1.

## 2. Decisions

| Area | Choice |
|---|---|
| Framework | Astro 7 (latest; 7.5.8 on 2027-01-01), `build.format: 'file'` so `.html` addresses stay |
| Islands | React, only for interactive parts |
| Styling | Tailwind 4, semantic tokens from `brand-tokens.css` |
| Components | shadcn/ui on the **UI SDK** base (owner's choice) |
| Libraries | TanStack wherever it has a real job (section 4) |
| Search | Pagefind for editorial pages; D1 full-text search for user content (R2) |
| Hosting | Cloudflare Workers with static assets, `cf` CLI. Netlify is removed |
| Data (R2) | D1 + Drizzle, R2 for images |
| Auth (R2) | Better Auth |
| Editor (R2) | Plate (has a shadcn registry for UI SDK) |
| Forms | Astro actions + Turnstile, copy in D1, mail via Cloudflare Email Service |
| Tooling | pnpm, oxlint, oxfmt, tsrs, ArkType at trust boundaries (Astro's `z` for content collections) |

Known risk: `@ui-sdk/react` is beta (0.1.0-beta.26) and has no `direction` provider. Pin exact versions. Right-to-left text follows `dir` on `<html>`.

## 3. Structure

Follows the `site-structure` standard: pages pick a layout and list sections.

```text
src/
  pages/            routes (religion pages: one [slug].astro)
  layouts/          BaseLayout, ReligionLayout, ArticleLayout
  components/
    layout/         Header, Footer, SeoHead, ThemeToggle
    sections/       Hero, Mission, ExploreCards, InsightOfDay, Contact, Newsletter
    religion/  culture/
    ui/             shadcn components, Container, Section, Stack
  features/         search/ compare/ cultures-explorer/ calendar/ forms/
                    community/ (R2)  admin/ (R2)
  content/          religions/ cultures/ observances/ articles/ pages/
  data/             site.ts navigation.ts socials.ts
  lib/  styles/  assets/
```

Each religion and culture list has one source: its content collection. Menu, directory, comparisons and home icons read it.

## 4. TanStack

| Library | Job | Release |
|---|---|---|
| Form | contact, newsletter, volunteer, dialogue, story forms | R1 |
| Table | cultures table view | R1 |
| Store | state shared between islands (compare tray) | R1 |
| Pacer (beta) | search debounce; draft autosave in R2 | R1 |
| Hotkeys | `/` opens search; editor and moderation shortcuts in R2 | R1 |
| Devtools, Intent | development only | R1 |
| Query | comments, profile, drafts, moderation queue | R2 |
| Router | `/admin` single-page app inside one Astro route | R2 |
| DB (release candidate) | moderation queue with instant approve/reject | R2 |
| Virtual | long admin lists only | R2 |
| Charts | moderation dashboard counts | R2 |
| Markdown | render comments safely | R2 |

Not used, no job: Start (it replaces Astro), AI, Highlight, Redact, Ranger, Workflow, Config.

Island rules: each island is its own React root. Share one browser `QueryClient` from a module; create a new one per server request. Keep articles and indexes as real HTML (no Virtual there).

## 5. Brand and design

- Story: copper and verdigris, taken from the logo medallion.
- Tokens: [brand-tokens.css](brand-tokens.css). All text pairs pass WCAG AA in light and dark (checked 2027-01-01).
- Components use role tokens only. Raw colours are banned by a lint check.
- Theme switch: System / Light / Dark with no flash.
- Logo: only a 200×193 raster exists. Make an SVG or get the original (`brand-kit`).
- Fonts: choose in the design-direction ticket, self-hosted.
- Skills for design tickets: `web-design-system`, `impeccable`, `ux-intent`, `refactoring-ui`, `graphic-design`, `web-ui-accessibility`, `modern-web-guidance`.
- `privacy.html` promises no third parties, analytics or external fonts. Keep that true or update the page.

## 6. Must not be lost

- Every `.html` address and `/`. `sitemap.xml`, `robots.txt`, `favicon.ico`, 404, `images/share/*.jpg`.
- Anchors: `index.html#home #about #programs #explore #donate #newsletter #contact`; `cultures.html#culture-*` (20); every religion `#sec-*` and sub-tab id. Copy ids exactly: they differ between pages, and Bahá'í order is not sequential.
- Behaviour: search with accent folding and keyboard control; Insight of the Day; religion tabs and deep links; culture search, filters, sort, cards/table, compare of 3, spotlight; religion and culture comparison; calendar tabs and faith filter; religion name filter; copy Zelle address; touch menus.
- Forms and their field names (contact, newsletter, volunteer, dialogue, culture story) and the spam trap.
- Donations: Zeffy link and Zelle address. Seven social links.
- Security headers and image caching from `netlify.toml`, moved to `public/_headers` (these do not apply to Worker responses, so set them in middleware too).
- Font Awesome licence credit if its icons stay.
- Dialogue page thread replies are fake today (alert only). R1 hides the reply box; R2 makes it real.

## 7. Tickets

Each ticket is one pull request. "After" lists what must be merged first.

### R1: the remake

| # | Ticket | After | Done when |
|---|---|---|---|
| 1 | Freeze and baseline: merge or close open upstream PRs (#12, #19), agree a content freeze, save screenshots and a list of all URLs and ids | — | baseline files committed |
| 2 | Scaffold Astro 7, React, Tailwind 4, pnpm, oxlint, oxfmt, tsrs, CI | 1 | build and checks pass in CI |
| 3 | Brand tokens, fonts, theme switch, raw-colour and contrast checks, `docs/design-system.md` | 2 | both themes pass checks, no flash |
| 4 | shadcn (UI SDK) components and layout primitives, plus a component showcase page kept out of search | 3 | showcase works in both themes |
| 5 | Three home page design directions; owner picks one | 4 | owner's choice recorded |
| 6 | BaseLayout, header, menu, footer, SeoHead, 404 | 5 | keyboard and phone menu pass |
| 7 | Religion schema and converter script (HTML to content), all 11 | 2 | text and ids match the baseline |
| 8 | Religion template | 6, 7 | 11 pages match text and anchors |
| 9 | Culture collection and cultures explorer (Table, Store) | 6 | 20 cards, all filters, anchors |
| 10 | Comparisons from collections, no page scraping | 7, 9 | same results as today |
| 11 | Home page sections and Insight of the Day | 6 | matches chosen direction |
| 12 | Remaining pages: religions, events calendar, dialogue, articles, topics, podcast, social, donate, volunteer, privacy | 6 | all 25 pages exist |
| 13 | Pagefind search dialog (Pacer, Hotkeys) | 8, 9, 12 | finds text on tabbed pages and jumps to it |
| 14 | Forms: TanStack Form, actions, ArkType, Turnstile, D1 copy, email | 12 | each form arrives; failures shown |
| 15 | Images through `astro:assets`; remove the photo Action and Python scripts | 11, 12 | no external photo links |
| 16 | Quality pass: accessibility, phone, speed, URL and id comparison with baseline | 8–15 | zero missing URLs or ids |
| 17 | Cloudflare: Worker, previews, headers, redirects, deploy from `main` | 2 | preview URL per PR |
| 18 | Go live: domain to Cloudflare, check live site, remove `netlify.toml`, `build.js`, old HTML | 16, 17 | live site verified; old host off after a week |

Parallel after ticket 6: 9, 11, 12. Ticket 7 and 17 can start right after 2.

Ticket 7 note: `build.js` copies every file not in its skip list. Until it is removed, add `docs` to that list so these notes are not published.

### R2: the community

| # | Ticket | After | Done when |
|---|---|---|---|
| 19 | Spike: EmDash (Astro CMS on D1/R2) against our own build | R1 | written yes/no |
| 20 | Rules first: community guidelines, terms, minimum age 13, privacy update, who moderates | R1 | approved by the organization |
| 21 | D1 schema, Drizzle migrations, Better Auth, roles (member, author, moderator, admin) | 19, 20 | sign up, verify, reset work |
| 22 | Comments with report, hide, ban, rate limits; first comment held | 21 | abuse cases tested |
| 23 | Plate editor, drafts, image upload to R2 | 21 | a draft survives reload |
| 24 | Article submission, review and publishing | 23 | nothing publishes without approval |
| 25 | `/admin` app: Router, Query, DB, Virtual, Charts | 22, 24 | only moderators get in (server checked) |
| 26 | Search user content with D1 full-text | 24 | published articles are found |
| 27 | Backups and restore test for D1 and R2 | 21 | a restore is proven |

## 8. Needed from the organization

- Cloudflare account that owns the site, and access to the `transculturalforum.org` DNS.
- Write access to `transculturalforum/tcf-website` (today: read only; work goes by pull request from a fork).
- Agreement to freeze content edits during R1.
- Workers Paid ($5/month) once R2 emails members.
- A newsletter sender, when one is wanted: Cloudflare Email does not allow marketing mail. R1 only collects addresses.

## 9. Sources

- TanStack: https://tanstack.com/libraries
- Astro 7: https://docs.astro.build/en/guides/upgrade-to/v7/ and https://docs.astro.build/en/guides/integrations-guide/cloudflare/
- UI SDK: https://ui-sdk.dev/
- Cloudflare Email limits: https://developers.cloudflare.com/email-service/reference/faq/

Versions and vendor limits come from docs read on 2027-01-01. Nothing was built or run.
