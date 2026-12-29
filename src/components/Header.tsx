"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { PAGE } from "@/content/copy";
import logo from "../../public/images/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const links = PAGE.nav.map((item) => (
    <a key={item.href} href={item.href} onClick={close}>
      {item.label}
    </a>
  ));

  return (
    <>
      <header className="site-header">
        <div className="wrap header-bar">
          <a href="#top" className="header-logo" onClick={close}>
            <Image src={logo} alt="Amast Health" sizes="150px" priority />
          </a>
          <nav className="header-nav" aria-label="On this page">
            {links}
          </nav>
          <div className="header-actions">
            <CallButton className="btn-sm header-call" />
            <QualifyButton className="btn-sm header-qualify" shortLabel="Qualify" onClick={close} />
            <button
              ref={toggle}
              type="button"
              className="menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon className="icon-menu" /> : <MenuIcon className="icon-menu" />}
            </button>
          </div>
        </div>
        <div id="site-menu" className="site-menu" data-open={open || undefined} inert={!open}>
          <nav className="wrap" aria-label="Menu">
            {links}
          </nav>
        </div>
      </header>
      <div className="menu-backdrop" data-open={open || undefined} aria-hidden="true" onClick={close} />
    </>
  );
}
