# Prototype of the new site (Astro)

The old site in the repo root is the source of the words; do not edit it from here.

- Run: `pnpm dev`, `pnpm build`. Before pushing: `pnpm check && pnpm lint && pnpm colors && pnpm build`.
- Pushing the `remake` branch publishes to https://today20092.github.io/tcf-website/.
- Structure: pages list sections (`components/sections`), client behaviour lives in `features/`. Internal links go through `lib/href.ts`.
- Colors come from `src/styles/tokens.css` only. Each faith has one pattern class, `thread-<slug>`, in `styles/patterns.css`: plain geometry, no sacred motifs.
- Components: shadcn on UI SDK (beta, versions pinned). UI SDK docs: `node_modules/@ui-sdk/react/docs/llms.txt`.
- TanStack Form, Table, Store, Pacer and Hotkeys are in use; Devtools is installed, unused.
- Plan: `docs/specs/ui-prototype.md`.
- Words have one owner: the old `*.html` files in the repo root. `lib/{legacy,religions,cultures,comparisons,events}.ts` are the only code that knows their markup; pages use those modules. When the old site goes away, replace the modules' insides, not the pages.
- Shared pieces before new ones: `components/ui` (Section, Prose, CardGrid, LinkCard, shadcn), `components/layout/PageHero`, `features/filter`, `features/forms/DemoForm`, `features/search`.
- Site search (Pagefind) exists only after `pnpm build`, not in `pnpm dev`.
