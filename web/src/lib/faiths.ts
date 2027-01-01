import list from "@/data/faiths.json";

const icons = import.meta.glob<string>("../assets/icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

// Font Awesome Free (CC BY 4.0); the comment in each file is kept out of the page.
export const faiths = list.map((f) => ({
  ...f,
  icon: icons[`../assets/icons/${f.slug}.svg`]!.replace(/<!--[\s\S]*?-->/g, "").replace(
    "<svg",
    '<svg aria-hidden="true"',
  ),
}));
export type Faith = (typeof faiths)[number];
