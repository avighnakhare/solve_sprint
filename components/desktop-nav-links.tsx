"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const EVENT_NAV_LINKS = [
  { href: "/#experience", label: "The experience" },
  { href: "/#businesses", label: "The challenges" },
  { href: "/#schedule", label: "The day" },
  { href: "/#faq", label: "Questions" },
];
export const NAV_LINKS = EVENT_NAV_LINKS;

export function DesktopNavLinks() {
  const pathname = usePathname();
  return <nav className="desktop-navigation" aria-label="Main navigation">
    {EVENT_NAV_LINKS.map(({ href, label }) =>
      <Link key={href} href={pathname === "/" ? href.slice(1) : href}>{label}</Link>)}
  </nav>;
}
