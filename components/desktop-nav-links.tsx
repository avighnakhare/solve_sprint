"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const EVENT_NAV_LINKS = [
  { href: "/#about", label: "How it works" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#families", label: "Directions" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#people", label: "Our team" },
];
export const NAV_LINKS = EVENT_NAV_LINKS;

export function DesktopNavLinks() {
  const pathname = usePathname();
  return <nav className="desktop-navigation" aria-label="Main navigation">
    {EVENT_NAV_LINKS.map(({ href, label }) =>
      <Link key={href} href={pathname === "/" ? href.slice(1) : href}>{label}</Link>)}
  </nav>;
}
