import {
  Accessibility,
  Box,
  Boxes,
  Files,
  FileText,
  FolderTree,
  Gem,
  Globe,
  Hammer,
  Handshake,
  Images,
  LayoutDashboard,
  LogIn,
  MailCheck,
  MessageSquare,
  MousePointerClick,
  Network,
  Palette,
  PenLine,
  Puzzle,
  Rocket,
  Ruler,
  Scissors,
  Search,
  Send,
  ShieldCheck,
  Shapes,
  Sparkles,
  ThumbsUp,
  UserCheck,
  Users,
  Eye,
  Database,
  Image,
  Moon,
  Smartphone,
  Lock,
  type Icon,
} from "@/components/icons";

/** The words of the "How we built this" page. `package` shows that package's version. */
export const stack: { name: string; logo: string; package?: string; does: string }[] = [
  { name: "Astro", logo: "astro", package: "astro", does: "Builds the pages" },
  { name: "React", logo: "react", package: "react", does: "Interactive parts" },
  { name: "Tailwind CSS", logo: "tailwind", package: "tailwindcss", does: "Styling" },
  { name: "shadcn/ui", logo: "shadcn", package: "shadcn", does: "Components we own" },
  { name: "UI SDK", logo: "uisdk", package: "@ui-sdk/react", does: "Accessible base (beta)" },
  { name: "TanStack", logo: "tanstack", does: "Forms, table, compare list, shortcuts" },
  { name: "Pagefind", logo: "pagefind", package: "pagefind", does: "Search, no server" },
  { name: "TypeScript", logo: "typescript", package: "typescript", does: "Catches mistakes" },
  { name: "GitHub", logo: "github", does: "Code, checks, preview" },
  { name: "Cloudflare", logo: "cloudflare", does: "Planned host" },
  { name: "Claude Code", logo: "claude", does: "The AI that wrote the code" },
];

export const roadmap: {
  title: string;
  icon: Icon;
  done?: boolean;
  sketch: "site" | "launch" | "login" | "editor" | "dashboard";
  items: [Icon, string][];
}[] = [
  {
    title: "The new design",
    icon: Sparkles,
    done: true,
    sketch: "site",
    items: [
      [Files, "Every page"],
      [Search, "Search"],
      [Moon, "Light and dark"],
      [Smartphone, "Phone layouts"],
    ],
  },
  {
    title: "Go live on Cloudflare",
    icon: Rocket,
    sketch: "launch",
    items: [
      [MailCheck, "Forms that send"],
      [ShieldCheck, "New privacy page"],
      [Globe, "transculturalforum.org"],
    ],
  },
  {
    title: "Logins",
    icon: LogIn,
    sketch: "login",
    items: [
      [Users, "Member accounts"],
      [MessageSquare, "Comments with reporting"],
      [FileText, "Community guidelines first"],
    ],
  },
  {
    title: "Write and submit articles",
    icon: PenLine,
    sketch: "editor",
    items: [
      [FileText, "Drafts"],
      [Image, "Pictures"],
      [UserCheck, "Approved before publishing"],
    ],
  },
  {
    title: "Administrator dashboard",
    icon: LayoutDashboard,
    sketch: "dashboard",
    items: [
      [Eye, "Review in one place"],
      [Lock, "Member roles"],
      [Database, "Workers, D1 and R2"],
    ],
  },
];

/** The three typefaces, each shown in itself. `face` is its Tailwind class. */
export const fonts = [
  { name: "Young Serif", face: "font-heading", use: "Headings", why: "Warm, with a bookish voice." },
  { name: "Figtree", face: "font-sans", use: "Menus and buttons", why: "Clear and friendly at small sizes." },
  { name: "Literata", face: "font-article", use: "Long reading", why: "Made for reading on screens." },
];

/** What was chosen, over what, and why. */
export const decisions: {
  group: string;
  items: { icon: Icon; chose: string; over?: string; why: string }[];
}[] = [
  {
    group: "Look",
    items: [
      { icon: Images, chose: "Woven patterns and doors", over: "Explorer and Magazine designs", why: "Each faith gets its own pattern and a way in." },
      { icon: Users, chose: "For curious learners", why: "One message: understand your neighbor." },
      { icon: Puzzle, chose: "Maia style", over: "Nova", why: "Rounder, softer buttons and fields." },
      { icon: Shapes, chose: "Phosphor icons", over: "Lucide", why: "Two-tone pictures that carry colour." },
      { icon: Image, chose: "Real photos", over: "An AI-made banner", why: "The AI picture is set aside, maybe for later." },
    ],
  },
  {
    group: "Reading",
    items: [
      { icon: FileText, chose: "Literata", over: "Libron", why: "Libron did not look good on screens." },
      { icon: Files, chose: "Contents left, notes right", over: "One long column", why: "On articles and faith pages." },
      { icon: MousePointerClick, chose: "Links with previews", why: "Peek at another faith without leaving." },
      { icon: Eye, chose: "Every article approved", why: "On our own admin page, later." },
    ],
  },
  {
    group: "Cultures",
    items: [
      { icon: Scissors, chose: "Less on each card", over: "Rows of buttons", why: "Photo and flags first, the rest behind Read more." },
      { icon: Palette, chose: "One colour per culture", over: "Blocks of text", why: "Faiths, dots for people and food photos." },
      { icon: Globe, chose: "A small globe (cobe)", over: "A full map library", why: "Light, and it follows the location buttons." },
      { icon: Handshake, chose: "Wikimedia food photos", over: "Unsplash", why: "Labelled by dish, free with credit." },
    ],
  },
  {
    group: "Running it",
    items: [
      { icon: Rocket, chose: "Cloudflare", over: "Netlify", why: "Hosting, and privacy-friendly analytics at launch." },
      { icon: PenLine, chose: "Articles as text files", over: "A content system such as EmDash", why: "Nothing to run until writers need it." },
      { icon: Search, chose: "Search built into the site", why: "No search server or trackers." },
      { icon: Sparkles, chose: "Design first", why: "Logins and comments wait on the roadmap." },
    ],
  },
];

export const articleFlow: [Icon, string][] = [
  [PenLine, "Write"],
  [Send, "Submit"],
  [Eye, "Review"],
  [Globe, "Publish"],
];

/** The words of the "Build it yourself" page. */
export const skills: { name: string; icon: Icon; does: string; url?: string }[] = [
  {
    name: "impeccable",
    icon: Gem,
    does: "Design direction: who the site is for, what it should feel like, new mockups.",
    url: "https://github.com/pbakaus/impeccable",
  },
  {
    name: "web-design-system",
    icon: Palette,
    does: "Colour tokens, light and dark themes, contrast checks.",
  },
  {
    name: "ux-intent",
    icon: MousePointerClick,
    does: "What goes where, and which button matters most.",
  },
  { name: "refactoring-ui", icon: Ruler, does: "Spacing, type and hierarchy polish." },
  { name: "graphic-design", icon: Shapes, does: "Icons, patterns and visual hierarchy." },
  {
    name: "site-structure",
    icon: FolderTree,
    does: "One shape for the code: page, layout, section, component.",
  },
  {
    name: "improve-codebase-architecture",
    icon: Boxes,
    does: "Finds where code should be gathered into fewer, stronger modules.",
    url: "https://github.com/mattpocock/skills",
  },
  {
    name: "codebase-design",
    icon: Box,
    does: "The rules for those modules: small to use, much done inside.",
    url: "https://github.com/mattpocock/skills",
  },
  {
    name: "shadcn",
    icon: Puzzle,
    does: "Adds and composes the components correctly.",
    url: "https://github.com/shadcn-ui/ui",
  },
  { name: "modern-web-guidance", icon: Globe, does: "Current ways to do things in the browser." },
  {
    name: "web-ui-accessibility",
    icon: Accessibility,
    does: "Keyboard, screen reader and contrast rules.",
  },
  { name: "typescript-best-practices", icon: ShieldCheck, does: "Safer TypeScript." },
  { name: "hydra", icon: Network, does: "Splits big work between several agents at once." },
];

/** What was actually typed (or dictated), with filler words trimmed. */
export const prompts: { step: string; icon: Icon; said: string; learn: string }[] = [
  {
    step: "Start by asking",
    icon: Search,
    said: "I want to remake the entire website. I want to know what kind of stack we're currently using. I want us to turn this into a beautiful website using all of the skills that I've been using. First of all, tell me what stack we're using and I want to switch it up.",
    learn: "Let the agent read what exists before it changes anything.",
  },
  {
    step: "Colours before screens",
    icon: Palette,
    said: "/web-design-system We also need to work on the colors. We want to use color tokens and make a brand design for this website.",
    learn: "Naming a skill makes the agent follow its method.",
  },
  {
    step: "Cut the scope",
    icon: Scissors,
    said: "/graphic-design Let's look at some prototypes, and put all the other tickets about accounts on the side. I just want to work on the UI. And then I want to publish this as a GitHub Pages to show other people what the site will look like.",
    learn: "Say what to leave out, and what finished looks like.",
  },
  {
    step: "Ask for other designs",
    icon: Images,
    said: "/impeccable Continue building upon B and C and make new designs, new styles that I can see, and use the same color tokens.",
    learn: "Choose from things you can see, not from descriptions.",
  },
  {
    step: "Say what you like, and why",
    icon: ThumbsUp,
    said: "The woven and the doors are really good. I like the patterns and the aesthetics of the woven one, and I like how the doors offer multiple ways in. I like how each faith has a pattern, so it's themed.",
    learn: "Reasons let the agent keep the right parts.",
  },
  {
    step: "Build",
    icon: Hammer,
    said: "Yes, build it in Astro and put it on GitHub Pages. Use subagents as necessary. Start building the foundations: Astro, the UI stack libraries, shadcn UI SDK.",
    learn: "Foundations first, then pages.",
  },
  {
    step: "All the pages",
    icon: Files,
    said: "/improve-codebase-architecture Use sub agents and build all of the same pages that are on the original website with this new theme. Make sure to use as many reusable components as possible.",
    learn: "Ask for reuse out loud.",
  },
  {
    step: "Make it easy to hand over",
    icon: Handshake,
    said: "I need a little sticky button that explains the stack and how we were able to build this. Show the color design system, and a roadmap: eventually logins, people can write and submit articles, an administrator dashboard, everything on Cloudflare.",
    learn: "Think about who gets the work next.",
  },
];
