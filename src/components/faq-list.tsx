"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-sand rounded-[28px] bg-white ring-1 ring-ocean/10">
      {items.map((item, index) => (
        <div key={item.q}>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            onClick={() => setOpen(open === index ? null : index)}
          >
            <span>
              <span className="block text-xs uppercase tracking-wide text-coral">{item.topic}</span>
              <span className="font-medium text-ocean">{item.q}</span>
            </span>
            <span className="text-turquoise">{open === index ? "–" : "+"}</span>
          </button>
          {open === index ? <p className="px-5 pb-4 text-sm text-ocean/80">{item.a}</p> : null}
        </div>
      ))}
    </div>
  );
}
