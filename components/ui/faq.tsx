"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqList({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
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
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                <span className="display text-xl">{item.question}</span>
                <ChevronDown
                  className={`shrink-0 text-acid transition-transform ${expanded ? "rotate-180" : ""}`}
                  size={20}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!expanded}
              className="pb-5 text-silver"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
