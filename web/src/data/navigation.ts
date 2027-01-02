import {
  Sparkles,
  Globe,
  ArrowLeftRight,
  CalendarDays,
  Share2,
  Mic,
  Newspaper,
  Lightbulb,
  MessagesSquare,
  Compass,
  HeartHandshake,
  Hand,
  Mail,
  ShieldCheck,
} from "@/components/icons";
import { faiths } from "@/lib/faiths";

export const mainLinks = [
  { label: "Religions", page: "religions.html", icon: Sparkles },
  { label: "Cultures", page: "cultures.html", icon: Globe },
  { label: "Compare", page: "comparisons.html", icon: ArrowLeftRight },
  { label: "Events", page: "events.html", icon: CalendarDays },
];

export const menuGroups = [
  {
    title: "Religions",
    links: faiths.map((f) => ({ label: f.name, page: `${f.slug}.html`, svg: f.icon })),
  },
  {
    title: "What we do",
    links: [
      { label: "Events", page: "events.html", icon: CalendarDays },
      { label: "Social media", page: "social-media.html", icon: Share2 },
      { label: "Podcast", page: "podcast.html", icon: Mic },
      { label: "Articles & research", page: "articles-archive.html", icon: Newspaper },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Cultures", page: "cultures.html", icon: Globe },
      { label: "Topics", page: "topics.html", icon: Lightbulb },
      { label: "Comparisons", page: "comparisons.html", icon: ArrowLeftRight },
      { label: "Free dialogue", page: "dialogue.html", icon: MessagesSquare },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Our mission", page: "#about", icon: Compass },
      { label: "Support us", page: "donate.html", icon: HeartHandshake },
      { label: "Volunteer", page: "volunteer.html", icon: Hand },
      { label: "Contact us", page: "#contact", icon: Mail },
      { label: "Privacy", page: "privacy.html", icon: ShieldCheck },
    ],
  },
];
