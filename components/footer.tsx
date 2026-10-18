import Link from "next/link";
import { SiteBrand } from "./site-brand";
import { NCStateLogo } from "./brand/NCStateLogo";
import { CONTACT_CONFIG } from "@/lib/site-config";

export function Footer() {
  return <footer className="site-footer"><div className="site-container">
    <div className="footer-main">
      <div className="footer-intro">
        <SiteBrand />
        <p>Student ideas. Real business challenges.<br />A day to see what you can do.</p>
        <NCStateLogo />
        <span className="footer-campus-label">NC State University · Raleigh, North Carolina</span>
      </div>
      <div><p className="eyebrow">Explore</p><nav aria-label="Footer navigation">
        <Link href="/events">The next event</Link>
        <Link href="/how-it-works">How it works</Link>
        <Link href="/about">Meet the organizers</Link>
        <Link href="/get-involved">Get involved</Link>
      </nav></div>
      <div className="footer-contact">
        <p className="eyebrow">Let’s talk</p><p>Questions, ideas, or a challenge to share?</p>
        <a href={`mailto:${CONTACT_CONFIG.generalEmail}`} className="text-link">Email the organizers <span aria-hidden="true">↗</span></a>
        <span>{CONTACT_CONFIG.generalEmail}</span>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} SolveSprint</p>
      <div><Link href="/legal/privacy">Privacy</Link><Link href="/legal/conduct">Code of conduct</Link><Link href="/legal/accessibility">Accessibility</Link></div>
      <a href="#main-content" className="back-to-top">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </div></footer>;
}
