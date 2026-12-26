"use client";

import { useState } from "react";
import { PageHeader } from "@/components/workspace/page-header";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { recordTypes } from "@/lib/catalog";
import { required } from "@/lib/validation";

export default function IntegrationsWorkspacePage() {
  const { integrations, saveIntegration } = useWorkspace();
  const [sourceSystem, setSourceSystem] = useState("");
  const [destinationSystem, setDestinationSystem] = useState("");
  const [event, setEvent] = useState("");
  const [recordType, setRecordType] = useState("");
  const [direction, setDirection] = useState("source-to-destination");
  const [frequency, setFrequency] = useState("on-approved-event");
  const [error, setError] = useState("");

  function onSubmit(formEvent: React.FormEvent) {
    formEvent.preventDefault();
    const message =
      required(sourceSystem, "Source system") ??
      required(destinationSystem, "Destination system") ??
      required(event, "Event") ??
      required(recordType, "Record type");
    if (message) {
      setError(message);
      return;
    }
    setError("");
    saveIntegration({
      sourceSystem: sourceSystem.trim(),
      destinationSystem: destinationSystem.trim(),
      event: event.trim(),
      recordType,
      direction,
      frequency,
    });
    setSourceSystem("");
    setDestinationSystem("");
    setEvent("");
    setRecordType("");
  }

  return (
    <>
      <PageHeader
        kicker="Integrations"
        title="Integration planning"
        copy="Draft the systems, approved event, record type, direction and frequency for intelligent system integration. Live synchronization is confirmed for a supported route."
        action={<ButtonLink href="/contact?type=integration">Enquire about integration</ButtonLink>}
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <form onSubmit={onSubmit} className="space-y-4 rounded-[14px] border border-line bg-white p-5" noValidate>
          <Field label="Source system" htmlFor="source">
            <Input id="source" value={sourceSystem} onChange={(event) => setSourceSystem(event.target.value)} />
          </Field>
          <Field label="Destination system" htmlFor="destination">
            <Input
              id="destination"
              value={destinationSystem}
              onChange={(event) => setDestinationSystem(event.target.value)}
            />
          </Field>
          <Field label="Approved event" htmlFor="event" hint="For example, order created or invoice issued.">
            <Input id="event" value={event} onChange={(event) => setEvent(event.target.value)} />
          </Field>
          <Field label="Record type" htmlFor="record">
            <Select id="record" value={recordType} onChange={(event) => setRecordType(event.target.value)}>
              <option value="">Select a record type</option>
              {recordTypes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Direction" htmlFor="direction">
            <Select id="direction" value={direction} onChange={(event) => setDirection(event.target.value)}>
              <option value="source-to-destination">Source to destination</option>
              <option value="destination-to-source">Destination to source</option>
              <option value="bidirectional">Both directions</option>
            </Select>
          </Field>
          <Field label="Desired frequency" htmlFor="frequency">
            <Select id="frequency" value={frequency} onChange={(event) => setFrequency(event.target.value)}>
              <option value="on-approved-event">When an approved event occurs</option>
              <option value="hourly">Hourly review window</option>
              <option value="daily">Daily review window</option>
            </Select>
          </Field>
          {error ? (
            <p className="text-sm text-danger" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit">Save draft</Button>
        </form>
        <section className="rounded-[14px] border border-line bg-white p-5">
          <h2 className="text-xl">Saved drafts</h2>
          {integrations.length === 0 ? (
            <p className="mt-3 text-steel">No integration drafts yet. Save a plan to keep it in this browser.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {integrations.map((draft) => (
                <li key={draft.id} className="rounded-[10px] border border-line p-3 text-sm">
                  <p className="font-medium">
                    {draft.sourceSystem} → {draft.destinationSystem}
                  </p>
                  <p className="mt-1 text-steel">
                    {draft.event} · {draft.recordType} · {draft.frequency}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
