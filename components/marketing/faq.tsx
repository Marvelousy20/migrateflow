"use client";

import { useId, useState } from "react";

export function FaqList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line rounded-[14px] border border-line bg-white">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.question}
                <span className="mono text-cobalt" aria-hidden="true">
                  {expanded ? "–" : "+"}
                </span>
              </button>
            </h3>
            {expanded ? (
              <div id={panelId} role="region" aria-labelledby={buttonId} className="px-5 pb-5 text-steel">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
