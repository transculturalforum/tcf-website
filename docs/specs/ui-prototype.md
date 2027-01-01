# Spec: UI prototype of the new site

Dated 2027-01-01. Goal: show people what the new site will look like, on GitHub Pages
(https://today20092.github.io/tcf-website/). Interface only. No accounts, server or working forms.
Cloudflare and community work is parked in [later.md](later.md).

## Locked choices

- Astro 7, `build.format: 'file'`, `base: '/tcf-website'`, pnpm
- Tailwind 4 with the tokens in [brand-tokens.css](brand-tokens.css); System / Light / Dark switch
- shadcn/ui on the UI SDK base (beta: pin exact versions)
- TanStack Form, Table, Store, Pacer, Hotkeys, Devtools (Query, Router and DB wait for accounts)
- Pagefind search
- Same words as today's site. Forms say "Demo, nothing is sent" and send nothing.
- Every prototype page is `noindex` and labelled as a prototype, so it is not taken for the real site.
- Home page (chosen 2027-01-01): [home-v3.html](../prototypes/home-v3.html). Doors as the way in, with the woven fonts, symbols and one pattern per faith. Each faith page is themed with its pattern. Fonts: Bricolage Grotesque + Figtree, self-hosted. Patterns are plain geometry, not sacred motifs.
- Fonts (chosen 2027-01-01): Young Serif headings, Figtree body, Literata for article text (`.prose-tcf`).

## Tickets

Done for every ticket: works on phone and desktop, light and dark, by keyboard; `web-ui-accessibility` check passes.
Design skills: `ux-intent`, `refactoring-ui`, `graphic-design`, `web-design-system`, `site-structure`.

1. **Foundation and live link.** Astro, Tailwind, tokens, theme switch, shadcn UI SDK, libraries, GitHub Pages workflow. Done: a placeholder page is live.
2. **Frame and home page.** Header, menu, footer, home page in the chosen direction.
3. **Religions.** Content moved out of the HTML into collections; one template for all 11; directory page. Keep anchor ids.
4. **Cultures and comparisons.** 20 cultures with filters, cards and table, compare.
5. **Remaining pages, search and polish.** Events, dialogue, articles, podcast, social, donate, volunteer, privacy, topics, 404, Pagefind, final pass.

Order: 1, then 2, then 3 and 4 in either order, then 5.
