"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { EVENT_NAV_LINKS } from "./desktop-nav-links";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setIsOpen(false); triggerRef.current?.focus(); }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  return <div className="mobile-navigation" ref={menuRef} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node)) setIsOpen(false);
  }}>
    <button ref={triggerRef} type="button" className="menu-trigger" aria-expanded={isOpen}
      aria-controls="mobile-menu-panel" aria-label={isOpen ? "Close navigation" : "Open navigation"}
      onClick={() => setIsOpen(!isOpen)}>
      <span>{isOpen ? "Close" : "Menu"}</span>
      <span className={`menu-lines ${isOpen ? "is-open" : ""}`} aria-hidden="true"><i /><i /></span>
    </button>
    {isOpen && <nav id="mobile-menu-panel" className="mobile-menu-panel" aria-label="Mobile navigation">
      {EVENT_NAV_LINKS.map(({ href, label }) =>
        <Link key={href} href={pathname === "/" ? href.slice(1) : href} onClick={() => setIsOpen(false)}>
          {label}<span aria-hidden="true">↗</span>
        </Link>)}
      <Link href="/#practice" onClick={() => setIsOpen(false)}>Try a challenge<span aria-hidden="true">↗</span></Link>
      <Link href="/get-involved" onClick={() => setIsOpen(false)}>Get involved<span aria-hidden="true">↗</span></Link>
    </nav>}
  </div>;
}
