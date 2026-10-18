import Link from "next/link";
import { DesktopNavLinks } from "./desktop-nav-links";
import { MobileMenu } from "./mobile-menu";
import { SiteBrand } from "./site-brand";

export function Navbar() {
  return <header className="site-header">
    <div className="utility-bar"><div className="site-container utility-inner">
      <span>A fresh perspective starts here.</span>
      <span>High school students <span aria-hidden="true">/</span> Local businesses <span aria-hidden="true">/</span> NC State</span>
    </div></div>
    <div className="navigation-bar"><div className="site-container navigation-inner">
      <SiteBrand />
      <DesktopNavLinks />
      <div className="navigation-actions">
        <Link className="button button-small navigation-cta" href="/#get-involved">Get involved <span aria-hidden="true">↗</span></Link>
        <MobileMenu />
      </div>
    </div></div>
  </header>;
}
