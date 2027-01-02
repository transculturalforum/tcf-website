import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied!");
    } catch {
      setStatus("Could not copy. Select the address and copy it.");
    }
    setTimeout(() => setStatus(""), 4000);
  };
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <Button variant="outline" className="h-11 px-4" onClick={copy}>
        Copy
      </Button>
      <span role="status" className="font-semibold">
        {status}
      </span>
    </span>
  );
}
