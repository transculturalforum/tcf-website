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

/** The words of the "Build it yourself" page. */
export const skills: { name: string; does: string; url?: string }[] = [
  {
    name: "impeccable",
    does: "Design direction: who the site is for, what it should feel like, new mockups.",
    url: "https://github.com/pbakaus/impeccable",
  },
  { name: "web-design-system", does: "Colour tokens, light and dark themes, contrast checks." },
  { name: "ux-intent", does: "What goes where, and which button matters most." },
  { name: "refactoring-ui", does: "Spacing, type and hierarchy polish." },
  { name: "graphic-design", does: "Icons, patterns and visual hierarchy." },
  { name: "site-structure", does: "One shape for the code: page, layout, section, component." },
  {
    name: "improve-codebase-architecture",
    does: "Finds where code should be gathered into fewer, stronger modules.",
    url: "https://github.com/mattpocock/skills",
  },
  {
    name: "codebase-design",
    does: "The rules for those modules: small to use, much done inside.",
    url: "https://github.com/mattpocock/skills",
  },
  {
    name: "shadcn",
    does: "Adds and composes the components correctly.",
    url: "https://github.com/shadcn-ui/ui",
  },
  { name: "modern-web-guidance", does: "Current ways to do things in the browser." },
  { name: "web-ui-accessibility", does: "Keyboard, screen reader and contrast rules." },
  { name: "typescript-best-practices", does: "Safer TypeScript." },
  { name: "hydra", does: "Splits big work between several agents at once." },
];

/** What was actually typed (or dictated), with filler words trimmed. */
export const prompts: { step: string; said: string; learn: string }[] = [
  {
    step: "Start by asking",
    said: "I want to remake the entire website. I want to know what kind of stack we're currently using. I want us to turn this into a beautiful website using all of the skills that I've been using. First of all, tell me what stack we're using and I want to switch it up.",
    learn: "Let the agent read what exists before it changes anything.",
  },
  {
    step: "Colours before screens",
    said: "/web-design-system We also need to work on the colors. We want to use color tokens and make a brand design for this website.",
    learn: "Naming a skill makes the agent follow its method.",
  },
  {
    step: "Cut the scope",
    said: "/graphic-design Let's look at some prototypes, and put all the other tickets about accounts on the side. I just want to work on the UI. And then I want to publish this as a GitHub Pages to show other people what the site will look like.",
    learn: "Say what to leave out, and what finished looks like.",
  },
  {
    step: "Ask for other designs",
    said: "/impeccable Continue building upon B and C and make new designs, new styles that I can see, and use the same color tokens.",
    learn: "Choose from things you can see, not from descriptions.",
  },
  {
    step: "Say what you like, and why",
    said: "The woven and the doors are really good. I like the patterns and the aesthetics of the woven one, and I like how the doors offer multiple ways in. I like how each faith has a pattern, so it's themed.",
    learn: "Reasons let the agent keep the right parts.",
  },
  {
    step: "Build",
    said: "Yes, build it in Astro and put it on GitHub Pages. Use subagents as necessary. Start building the foundations: Astro, the UI stack libraries, shadcn UI SDK.",
    learn: "Foundations first, then pages.",
  },
  {
    step: "All the pages",
    said: "/improve-codebase-architecture Use sub agents and build all of the same pages that are on the original website with this new theme. Make sure to use as many reusable components as possible.",
    learn: "Ask for reuse out loud.",
  },
  {
    step: "Make it easy to hand over",
    said: "I need a little sticky button that explains the stack and how we were able to build this. Show the color design system, and a roadmap: eventually logins, people can write and submit articles, an administrator dashboard, everything on Cloudflare.",
    learn: "Think about who gets the work next.",
  },
];
