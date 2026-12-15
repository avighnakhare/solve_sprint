import Image from "next/image";
import Link from "next/link";

export function SiteMark({ className = "" }: { className?: string; priority?: boolean }) {
  return <Image src="/brand/mark.svg" className={className} width={48} height={48} alt="" />;
}

export function Wordmark({ priority = false }: { priority?: boolean }) {
  return <Image src="/brand/wordmark.svg" width={2670} height={725} priority={priority} alt="SolveSprint" />;
}

export function SiteBrand({ className = "", descriptor, copyClassName = "" }: {
  className?: string; descriptor?: string; copyClassName?: string;
}) {
  return <Link href="/" className={`site-brand ${className}`} aria-label="SolveSprint home">
    <span className={`site-wordmark ${copyClassName}`}><Wordmark /></span>
    {descriptor && <span className="site-brand-descriptor">{descriptor}</span>}
  </Link>;
}
