"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { contact, enquiryTypes } from "@/lib/config/contact";
import { site } from "@/lib/config/site";
import { isEmail, required } from "@/lib/validation";

type Errors = Partial<
  Record<"name" | "email" | "company" | "type" | "message", string>
>;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  const mailto = useMemo(() => {
    if (!contact.email || !draft) return null;
    return `mailto:${contact.email}?subject=${encodeURIComponent(`${site.name} ${type} enquiry`)}&body=${encodeURIComponent(draft)}`;
  }, [draft, type]);

  function validate(): Errors {
    const next: Errors = {};
    const nameError = required(name, "Full name");
    const emailError =
      required(email, "Business email") ?? (isEmail(email) ? null : "Enter a valid business email.");
    const companyError = required(company, "Company");
    const typeError = required(type, "Enquiry type");
    const messageError = required(message, "Message");
    if (nameError) next.name = nameError;
    if (emailError) next.email = emailError;
    if (companyError) next.company = companyError;
    if (typeError) next.type = typeError;
    if (messageError) next.message = messageError;
    return next;
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    setCopied(false);
    if (Object.keys(next).length) return;
    const typeLabel = enquiryTypes.find((item) => item.value === type)?.label ?? type;
    setDraft(
      [
        `Name: ${name.trim()}`,
        `Business email: ${email.trim()}`,
        `Company: ${company.trim()}`,
        `Enquiry type: ${typeLabel}`,
        source.trim() ? `Source: ${source.trim()}` : null,
        destination.trim() ? `Destination: ${destination.trim()}` : null,
        "",
        message.trim(),
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }

  async function copyDraft() {
    await navigator.clipboard.writeText(draft);
    setCopied(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Field label="Full name" htmlFor="name" error={errors.name}>
        <Input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>
      <Field label="Business email" htmlFor="email" error={errors.email}>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>
      <Field label="Company" htmlFor="company" error={errors.company}>
        <Input
          id="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          autoComplete="organization"
          aria-invalid={Boolean(errors.company)}
        />
      </Field>
      <Field label="Enquiry type" htmlFor="type" error={errors.type}>
        <Select
          id="type"
          value={type}
          onChange={(event) => setType(event.target.value)}
          aria-invalid={Boolean(errors.type)}
        >
          <option value="">Select an enquiry type</option>
          {enquiryTypes.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Source system" htmlFor="source" hint="Optional">
          <Input id="source" value={source} onChange={(event) => setSource(event.target.value)} />
        </Field>
        <Field label="Destination system" htmlFor="destination" hint="Optional">
          <Input
            id="destination"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          />
        </Field>
      </div>
      <Field label="Message" htmlFor="message" error={errors.message}>
        <Textarea
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
      </Field>
      <Button type="submit">Prepare enquiry</Button>
      {draft ? (
        <div className="rounded-[12px] border border-line bg-paper p-4">
          <p className="text-sm font-medium text-ink">Enquiry prepared</p>
          <p className="mt-1 text-sm text-steel">
            Open your email client to send this enquiry to {contact.email}, or copy the
            details below.
          </p>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-sm text-ink">{draft}</pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={copyDraft}>
              {copied ? "Copied" : "Copy enquiry"}
            </Button>
            {mailto ? (
              <a
                href={mailto}
                className="inline-flex min-h-11 items-center rounded-[10px] border border-line bg-white px-4 text-sm font-semibold"
              >
                Open email
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </form>
  );
}
