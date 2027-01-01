# Prototype of the new site (Astro)

The old site in the repo root is the source of the words; do not edit it from here.

- Run: `pnpm dev`, `pnpm build`. Before pushing: `pnpm check && pnpm lint && pnpm colors && pnpm build`.
- Pushing the `remake` branch publishes to https://today20092.github.io/tcf-website/.
- Structure: pages list sections (`components/sections`), client behaviour lives in `features/`. Internal links go through `lib/href.ts`.
- Colors come from `src/styles/tokens.css` only. Each faith has one pattern class, `thread-<slug>`, in `styles/patterns.css`: plain geometry, no sacred motifs.
- Components: shadcn on UI SDK (beta, versions pinned). UI SDK docs: `node_modules/@ui-sdk/react/docs/llms.txt`.
- Installed for later tickets: TanStack Form, Table, Store, Pacer, Hotkeys, Devtools, and Pagefind.
- Plan: `docs/specs/ui-prototype.md`.
