/** The words of the "How we built this" page. `package` shows that package's version. */
export const stack: { name: string; package?: string; does: string }[] = [
  { name: "Astro", package: "astro", does: "Builds every page into plain HTML." },
  { name: "React", package: "react", does: "Runs the interactive parts: filters, forms, search." },
  { name: "Tailwind CSS", package: "tailwindcss", does: "Styling, driven by the colour tokens." },
  { name: "shadcn/ui", package: "shadcn", does: "Component code we own and can change." },
  {
    name: "UI SDK",
    package: "@ui-sdk/react",
    does: "The accessible base under shadcn/ui. Still in beta, so its version is fixed.",
  },
  { name: "TanStack Form", package: "@tanstack/react-form", does: "Forms and their checks." },
  { name: "TanStack Table", package: "@tanstack/react-table", does: "The culture table view." },
  {
    name: "TanStack Store, Pacer and Hotkeys",
    does: "The compare list, a short pause while you type in search, and the / shortcut.",
  },
  { name: "Pagefind", package: "pagefind", does: "Site search with no server." },
  {
    name: "TypeScript",
    package: "typescript",
    does: "Catches mistakes before they are published.",
  },
  {
    name: "Automatic checks",
    does: "Types, code lint, tests, colour rules and contrast run before each publish.",
  },
  {
    name: "Hosting",
    does: "The preview is on GitHub Pages. Cloudflare is planned for the real site.",
  },
];

export const roadmap = [
  {
    status: "Built (preview)",
    title: "The new design",
    items: [
      "Every page of the current site, in the new design",
      "Site search, light and dark themes, phone layouts",
    ],
  },
  {
    status: "Planned",
    title: "Go live on Cloudflare",
    items: [
      "Connect the forms: in this preview they send nothing",
      "Update the privacy page for the new host",
      "Point transculturalforum.org at the new site",
    ],
  },
  {
    status: "Planned",
    title: "Logins",
    items: [
      "Accounts for members",
      "Comments with reporting and moderation",
      "Community guidelines and a privacy update first",
    ],
  },
  {
    status: "Planned",
    title: "Write and submit articles",
    items: [
      "A simple editor with drafts and pictures",
      "Members submit; nothing is published until someone approves it",
    ],
  },
  {
    status: "Planned",
    title: "Administrator dashboard",
    items: [
      "Review articles and comments in one place",
      "Manage members and their roles",
      "Runs on Cloudflare Workers, with the D1 database and R2 file storage",
    ],
  },
];
