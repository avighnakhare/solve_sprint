"use client";

import { usePathname } from "next/navigation";

export function SiteFrame({ children, header, footer }: {
  children: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === "/") return <>{children}</>;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {header}
      <main id="main-content">{children}</main>
      {footer}
    </>
  );
}
