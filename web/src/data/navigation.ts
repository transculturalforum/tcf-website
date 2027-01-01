import { faiths } from "@/lib/faiths";

export const mainLinks = [
  { label: "Religions", page: "religions.html" },
  { label: "Cultures", page: "cultures.html" },
  { label: "Compare", page: "comparisons.html" },
  { label: "Events", page: "events.html" },
];

export const menuGroups = [
  { title: "Religions", links: faiths.map((f) => ({ label: f.name, page: `${f.slug}.html` })) },
  {
    title: "What we do",
    links: [
      { label: "Events", page: "events.html" },
      { label: "Social media", page: "social-media.html" },
      { label: "Podcast", page: "podcast.html" },
      { label: "Articles & research", page: "articles-archive.html" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Cultures", page: "cultures.html" },
      { label: "Topics", page: "topics.html" },
      { label: "Comparisons", page: "comparisons.html" },
      { label: "Free dialogue", page: "dialogue.html" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Our mission", page: "#about" },
      { label: "Support us", page: "donate.html" },
      { label: "Volunteer", page: "volunteer.html" },
      { label: "Contact us", page: "#contact" },
      { label: "Privacy", page: "privacy.html" },
    ],
  },
];
