import { useForm } from "@tanstack/react-form";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  options?: string[];
};

/** Every form on the prototype. It validates like the real one and sends nothing. */
export function DemoForm({ fields, submitLabel }: { fields: FormField[]; submitLabel: string }) {
  const uid = useId(); // keeps ids unique with two forms on a page
  const [done, setDone] = useState(false);
  const form = useForm({
    defaultValues: Object.fromEntries(fields.map((f) => [f.name, ""])) as Record<string, string>,
    onSubmit: ({ formApi }) => {
      setDone(true);
      formApi.reset();
    },
  });
  return (
    <form
      noValidate
      className="max-w-xl"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(false);
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        {fields.map((f) => (
          <form.Field
            key={f.name}
            name={f.name}
            validators={{
              onSubmit: ({ value }) => {
                if (f.required && !value?.trim()) return `Enter ${f.label.toLowerCase()}.`;
                if (f.type === "email" && value && !/^\S+@\S+\.\S+$/.test(value))
                  return "Enter an email like name@example.com.";
                return undefined;
              },
            }}
          >
            {(field) => {
              const error = field.state.meta.errors[0] as string | undefined;
              const props = {
                id: uid + field.name,
                name: field.name,
                required: f.required,
                value: field.state.value ?? "", // a field added later has no default yet
                onBlur: field.handleBlur,
                "aria-invalid": error ? true : undefined,
                "aria-describedby": error ? `${uid}${field.name}-error` : undefined,
              };
              const change = (e: { currentTarget: { value: string } }) =>
                field.handleChange(e.currentTarget.value);
              return (
                <Field data-invalid={error ? true : undefined}>
                  <FieldLabel htmlFor={uid + field.name}>
                    {f.label}
                    {f.required ? "" : " (optional)"}
                  </FieldLabel>
                  {f.type === "textarea" ? (
                    <Textarea {...props} rows={5} placeholder={f.placeholder} onChange={change} />
                  ) : f.type === "select" ? (
                    <NativeSelect {...props} onChange={change}>
                      <NativeSelectOption value="">Choose one</NativeSelectOption>
                      {f.options?.map((o) => (
                        <NativeSelectOption key={o} value={o}>
                          {o}
                        </NativeSelectOption>
                      ))}
                    </NativeSelect>
                  ) : (
                    <Input
                      {...props}
                      type={f.type ?? "text"}
                      placeholder={f.placeholder}
                      onChange={change}
                      className="h-11"
                    />
                  )}
                  {error && <FieldError id={`${uid}${field.name}-error`}>{error}</FieldError>}
                </Field>
              );
            }}
          </form.Field>
        ))}
        <Button type="submit" size="lg" className="h-11 self-start px-6">
          {submitLabel}
        </Button>
        <p role="status" className="font-semibold">
          {done ? "Demo only: nothing was sent." : ""}
        </p>
      </FieldGroup>
    </form>
  );
}
