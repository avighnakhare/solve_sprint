import Link from "next/link";

export function SiteMark({ className = "" }: { className?: string; priority?: boolean }) {
  return <span className={`site-monogram ${className}`} aria-hidden="true">s.</span>;
}

export function SiteBrand({ className = "", descriptor, copyClassName = "" }: {
  className?: string; descriptor?: string; copyClassName?: string;
}) {
  return <Link href="/" className={`site-brand ${className}`} aria-label="SolveSprint home">
    <span className={`site-wordmark ${copyClassName}`}>SolveSprint<span>.</span></span>
    {descriptor && <span className="site-brand-descriptor">{descriptor}</span>}
  </Link>;
}
