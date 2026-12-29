"use client";

import { useEffect, useState } from "react";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { FORM_SECTION_ID } from "@/lib/constants";

/** Sticky phone-width CTA bar. Steps aside once the form is on screen. */
export default function MobileCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const form = document.getElementById(FORM_SECTION_ID);
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: "0px 0px -25% 0px",
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mobile-cta" data-hidden={hidden || undefined}>
      <CallButton short />
      <QualifyButton />
    </div>
  );
}
