# The new site (Astro)

Self-contained: nothing here reads files outside `web/`.

- Run: `pnpm dev`, `pnpm build`. Before pushing: `pnpm check && pnpm lint && pnpm colors && pnpm build`.
- Pushing the `remake` branch publishes a preview to https://today20092.github.io/tcf-website/. The build defaults to the real site (root path, indexed); the preview sets `SITE_URL`, `BASE_PATH` and `PUBLIC_PROTOTYPE=true` (noindex, footer note, "How we built this" button).
- The forms are demos and send nothing. Connect them before going live.
- Structure: pages list sections (`components/sections`), client behaviour lives in `features/`. Internal links go through `lib/href.ts`.
- Colors come from `src/styles/tokens.css` only. Each faith has one pattern class, `thread-<slug>`, in `styles/patterns.css`: plain geometry, no sacred motifs.
- Components: shadcn on UI SDK (beta, versions pinned). UI SDK docs: `node_modules/@ui-sdk/react/docs/llms.txt`.
- TanStack Form, Table, Store, Pacer and Hotkeys are in use; Devtools is installed, unused.
- Plan: `docs/specs/ui-prototype.md`; later work: `docs/specs/later.md`.
- Words live in `src/content/*.json` (HTML fields hold trusted markup; links start with `%BASE%/`). The modules in `lib/` are how pages read them. Photos are in `public/images`.
- Wiki links (`lib/wiki.ts`): the first mention of another faith in article text links itself; `[[islam]]` or `[[islam|label]]` links on purpose. `WikiPreview.astro` shows the hover card for any such link inside `.prose-tcf`.
- Articles are Markdown in `content/articles/` (schema in `content.config.ts`); `pages/articles/[slug].astro` lays them out. Long reading pages (articles and faith pages) share `components/layout/ReadingLayout.astro`: contents on the left, footnotes beside the text.
- Shared pieces before new ones: `components/ui` (Section, Prose, CardGrid, LinkCard, shadcn), `components/layout/PageHero`, `features/filter`, `features/forms/DemoForm`, `features/search`.
- Site search (Pagefind) exists only after `pnpm build`, not in `pnpm dev`.
- Show, then tell: icons from `components/icons.ts` (Phosphor: duotone pictures, regular controls; add new ones there), steps with `components/ui/Flow.astro`, motion only through `styles/motion.css` (respects reduced motion). Tool and social logos are local files in `public/brands` (from favicons.page); they stay their owners' trademarks.
