// The only code that knows the old calendar markup in events.html.
import { cleanHtml, readPage } from "./legacy.ts";

export function readEvents() {
  const { $, title, description } = readPage("events.html");
  const text = (selector: string) => $(selector).first().text().replace(/\s+/g, " ").trim();
  return {
    title,
    description,
    heading: text("header h1"),
    intro: text("header p"),
    tcf: {
      heading: text("#tcf-calendar-content h2"),
      stayTitle: text(".stay-tuned-title"),
      stayText: text(".stay-tuned-text"),
    },
    cultures: {
      heading: text("#cultures-calendar-content h2"),
      intro: text("#cultures-calendar-content > p"),
    },
    tabs: $("#sidebar-tabs a")
      .toArray()
      .map((a) => $(a).text().trim()),
    questionsHtml: cleanHtml($(".sidebar-info-box").html()!),
    events: $(".culture-card")
      .toArray()
      .map((el) => {
        const card = $(el);
        return {
          title: card.find("h3").text().trim(),
          date: card.find(".culture-date").text().trim(),
          type: card.find(".culture-type").text().trim(),
          html: cleanHtml(card.children("p").html()!),
        };
      }),
  };
}
export type EventsData = ReturnType<typeof readEvents>;
