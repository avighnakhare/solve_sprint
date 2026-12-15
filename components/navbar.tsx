import { STUDENT_ACTION } from "@/lib/site-config";
import { DesktopNavLinks } from "./desktop-nav-links";
import { MobileMenu } from "./mobile-menu";
import { SiteBrand } from "./site-brand";

export function Navbar() {
  return <header className="site-header">
    <div className="navigation-bar"><div className="site-container navigation-inner">
      <SiteBrand />
      <DesktopNavLinks />
      <div className="navigation-actions">
        <a className="button button-small navigation-cta" href={STUDENT_ACTION.url}>{STUDENT_ACTION.label} <span aria-hidden="true">↗</span></a>
        <MobileMenu />
      </div>
    </div></div>
  </header>;
}
