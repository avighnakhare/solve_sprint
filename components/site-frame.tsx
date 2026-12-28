export function SiteFrame({ children, header, footer }: {
  children: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {header}
      <main id="main-content">{children}</main>
      {footer}
    </>
  );
}
