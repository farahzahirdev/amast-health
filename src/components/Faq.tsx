"use client";

import { useState } from "react";
import { PAGE } from "@/content/copy";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-heading">
      <div className="wrap faq-grid">
        <h2 id="faq-heading">Common questions</h2>
        <div className="faq-list">
          {PAGE.faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="faq-item" data-open={isOpen || undefined}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {faq.q}
                  </button>
                </h3>
                <div id={`faq-a-${i}`} className="faq-panel" role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
