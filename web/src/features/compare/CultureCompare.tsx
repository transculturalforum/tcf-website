import { useState } from "react";
import { Button } from "@/components/ui/button";
import { href } from "@/lib/href";
import { Columns } from "./Columns";
import { Picker, reveal } from "./Picker";

type Culture = {
  id: string;
  name: string;
  tag: string;
  sections: { topic: string; title: string; html: string }[];
};

export function CultureCompare({
  cultures,
  topics,
}: {
  cultures: Culture[];
  topics: { value: string; label: string }[];
}) {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [topic, setTopic] = useState("");
  const [shown, setShown] = useState(false);
  const [problem, setProblem] = useState("");

  const a = cultures.find((c) => c.id === first);
  const b = cultures.find((c) => c.id === second);

  const run = () => {
    if (!first || !second || !topic)
      return setProblem("Please select two cultures and the topic you wish to compare.");
    if (first === second) return setProblem("Please select two different cultures to compare.");
    setProblem("");
    setShown(true);
  };

  const cell = (c: Culture, t: string) => {
    const section = c.sections.find((s) => s.topic === t);
    return `<h4>${topics.find((o) => o.value === t)?.label}</h4>${section?.html ?? ""}`;
  };
  const wanted = topics
    .map((t) => t.value)
    .filter((t) => t !== "all" && (topic === "all" || t === topic));
  const options = cultures.map((c) => ({ value: c.id, label: c.name }));

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <Picker
          label="1. Select First Culture:"
          placeholder="-- Choose First Culture --"
          value={first}
          options={options}
          onChange={setFirst}
        />
        <Picker
          label="2. Select Second Culture:"
          placeholder="-- Choose Second Culture --"
          value={second}
          options={options}
          onChange={setSecond}
        />
        <Picker
          label="3. Select Topic:"
          placeholder="-- Choose Topic --"
          value={topic}
          options={topics}
          onChange={setTopic}
        />
      </div>
      <Button size="lg" className="mt-4 h-11 px-6" onClick={run}>
        Compare Cultures
      </Button>
      <p role="alert" className="mt-2 font-semibold">
        {problem}
      </p>
      {shown && a && b && first !== second && topic && (
        <div ref={reveal} className="mt-4 scroll-mt-4">
          <h3 className="text-2xl font-extrabold">
            {a.name} &amp; {b.name}
          </h3>
          <p className="text-muted-foreground">
            Comparing: {topics.find((o) => o.value === topic)?.label}
          </p>
          <Columns
            key={`${first}+${second}+${topic}`}
            heads={[`<h3>${a.name}</h3><p>${a.tag}</p>`, `<h3>${b.name}</h3><p>${b.tag}</p>`]}
            rows={wanted.map((t) => [cell(a, t), cell(b, t)])}
          />
          <div className="mt-6 rounded-2xl bg-secondary p-5">
            <p>If you want to know more, visit our Cultures page.</p>
            <a className="font-semibold text-link underline" href={href("cultures.html")}>
              Visit Cultures Page
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
