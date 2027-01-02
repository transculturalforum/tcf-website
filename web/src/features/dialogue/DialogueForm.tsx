import { useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { DemoForm, type FormField } from "@/features/forms/DemoForm";

const who: FormField[] = [
  { name: "name", label: "First Name (or Initials)", required: true },
  { name: "email", label: "Email (Kept private)", type: "email", required: true },
];
const question: FormField[] = [
  ...who,
  {
    name: "message",
    label: "Your Question",
    type: "textarea",
    required: true,
    placeholder: "What would you like to know?",
  },
];
const comment: FormField[] = [
  ...who,
  {
    name: "section_category",
    label: "1. Choose Section / Category",
    type: "select",
    required: true,
    options: [
      "All Sections",
      "Discussions",
      "Topics & Articles",
      "Religions",
      "Cultures",
      "Comparisons",
    ],
  },
  {
    name: "target_article_or_idea",
    label: "2. Type the Exact Article / Idea",
    required: true,
    placeholder: "Type the title...",
  },
  {
    name: "message",
    label: "Your Comment on this Article / Idea",
    type: "textarea",
    required: true,
    placeholder: "Share your perspective, addition, or scholarly insight on the selected idea...",
  },
  {
    name: "reference_source",
    label: "Reference / Source for Your Comment",
    type: "textarea",
    required: true,
    placeholder:
      "Please cite your source (e.g., Scriptural verse, academic paper, historical book, author, or direct URL)...",
  },
];

export function DialogueForm() {
  const [isComment, setComment] = useState(false);
  return (
    <div className="flex max-w-xl flex-col gap-5">
      <Field>
        <FieldLabel htmlFor="submission_type">What would you like to submit?</FieldLabel>
        <NativeSelect
          id="submission_type"
          name="submission_type"
          value={isComment ? "Comment on an Idea / Article" : "Question"}
          onChange={(e) => setComment(e.currentTarget.value !== "Question")}
        >
          <NativeSelectOption value="Question">
            Ask a General Question (for Q&A Board)
          </NativeSelectOption>
          <NativeSelectOption value="Comment on an Idea / Article">
            Add a Comment to a Specific Article or Idea (Reference Required)
          </NativeSelectOption>
        </NativeSelect>
      </Field>
      {isComment && (
        <p className="text-sm text-muted-foreground">
          Comments on articles or ideas cannot be published without a verifiable reference.
        </p>
      )}
      <DemoForm
        fields={isComment ? comment : question}
        submitLabel={isComment ? "Submit Comment & Reference" : "Submit Question"}
      />
    </div>
  );
}
