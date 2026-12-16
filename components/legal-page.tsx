"use client";

import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import Link from "next/link";

export interface TocItem {
  id: string;
  label: string;
}

export interface LegalDocMeta {
  version?: string;
  effectiveDate?: string;
  lastUpdated?: string;
  contact?: string | null;
  jurisdiction?: string;
  archiveHref?: string | null;
  relatedLinks?: { href: string; label: string }[];
}

export function LegalPage({
  title,
  summary,
  toc,
  meta,
  children,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  toc?: TocItem[];
  meta?: LegalDocMeta;
  children: ReactNode;
}) {

  const [active, setActive] = useState("");
  useEffect(() => {
    if (!toc?.length) return;
    const sections = toc.map(item => document.getElementById(item.id));
    function syncSection() {
      let current = "";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= 140) current = section.id;
      }
      setActive(current);
    }
    syncSection();
    window.addEventListener("scroll", syncSection, { passive: true });
    window.addEventListener("resize", syncSection);
    return () => {
      window.removeEventListener("scroll", syncSection);
      window.removeEventListener("resize", syncSection);
    };
  }, [toc]);

  const contents = toc?.length ? (
    <ol>
      {toc.map(item => (
        <li key={item.id}>
          <a href={"#" + item.id} aria-current={active === item.id ? "location" : undefined}
            onClick={event => {
              const menu = event.currentTarget.closest("details");
              if (menu) menu.open = false;
            }}>
            {item.label.replace(/^\d+\.\s*/, "")}
          </a>
        </li>
      ))}
    </ol>
  ) : null;
  const links = meta?.relatedLinks?.filter(item => item.href !== "/legal");
  const pending = meta?.effectiveDate === "Pending attorney review";
  return (
    <article className="lp-article" id="document">
      <header className="lp-header">
        <Link href="/legal" className="lp-back">← Rules and policies</Link>
        <h1>{title}</h1>
        <p className="lp-summary">{summary}</p>
        {meta && (
          <div className="lp-meta">
            {meta.lastUpdated && <span>Updated {meta.lastUpdated}</span>}
            {meta.version && <span>Version {meta.version.split(/ +/)[0]}</span>}
            {meta.effectiveDate && <span>{pending ? "Draft pending attorney review" : "Effective " + meta.effectiveDate}</span>}
            {meta.jurisdiction && <span>{meta.jurisdiction}</span>}
            {meta.archiveHref && <a href={meta.archiveHref}>Previous versions</a>}
          </div>
        )}
      </header>
      <div className="lp-body">
        {contents && <>
          <details className="lp-mobile">
            <summary>Jump to a section</summary>
            <nav aria-label="Sections">{contents}</nav>
          </details>
          <nav className="lp-index" aria-label="On this page">
            <h2>On this page</h2>
            {contents}
          </nav>
        </>}
        <div className="lp-content">
          {children}
          <nav className="lp-end" aria-label="More information">
            {links?.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <a href={meta?.contact ? "mailto:" + meta.contact : "/legal#contact"}>Contact SolveSprint</a>
            <a href="#document">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </article>
  );
}

export function LegalSection({
  id,
  number,
  title,
  children,
}: {
  id?: string;
  number?: string | number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="lp-section" id={id} tabIndex={-1}>
      <h2 className="lp-section__heading">
        {number !== undefined && (
          <span className="lp-section__num" aria-hidden="true">
            {number}.
          </span>
        )}
        {title}
      </h2>
      <div className="lp-section__body">{children}</div>
    </section>
  );
}

export function LegalCallout({
  children,
  variant = "note",
}: {
  children: ReactNode;
  variant?: "note" | "warning" | "important";
}) {
  return <div className={`lp-callout lp-callout--${variant}`}>{children}</div>;
}
