"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { contact, enquiryTypes, isEnquiryType } from "@/lib/config/contact";
import { validateEnquiry, type EnquiryErrors } from "@/lib/contact/enquiry";

export function ContactForm() {
  const searchParams = useSearchParams();
  const presetType = searchParams.get("type");
  const startedAtRef = useRef<number | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [typeOverride, setTypeOverride] = useState<string | null>(null);
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const type = typeOverride ?? (isEnquiryType(presetType) ? presetType : "");

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validateEnquiry({ name, email, company, type, source, destination, message });
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          type,
          source,
          destination,
          message,
          website,
          startedAt: startedAtRef.current ?? 0,
        }),
      });
      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; errors?: EnquiryErrors }
        | null;
      if (!response.ok || !payload?.ok) {
        if (payload?.errors) setErrors(payload.errors);
        setFormError(payload?.error || "The enquiry could not be delivered. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setFormError("The enquiry could not be delivered. Please try again or email admin@gberaflow.com.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[12px] border border-line bg-paper p-5" role="status">
        <p className="text-lg font-semibold text-ink">Enquiry delivered</p>
        <p className="mt-2 text-steel">
          Your message was accepted for delivery to {contact.email}. The team will reply
          to the business email you provided.
        </p>
      </div>
    );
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
          onChange={(event) => setTypeOverride(event.target.value)}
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
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      {formError ? (
        <p className="text-sm text-danger" role="alert">
          {formError}
        </p>
      ) : null}
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending enquiry…" : "Send enquiry"}
      </Button>
    </form>
  );
}
