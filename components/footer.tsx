import Link from "next/link";
import { SiteBrand } from "./site-brand";
import { CONTACT_CONFIG } from "@/lib/site-config";

export function Footer() {
  return <footer className="site-footer"><div className="site-container">
    <div className="footer-main">
      <div className="footer-intro">
        <SiteBrand />
        <p>A student-led business competition for grades 6 to 12.</p>
        <span className="footer-campus-label">NC State University, Raleigh, North Carolina</span>
      </div>
      <div><p className="eyebrow">Explore</p><nav aria-label="Footer navigation">
        <Link href="/events">Event schedule</Link>
        <Link href="/how-it-works">How it works</Link>
        <Link href="/about">Meet the organizers</Link>
        <Link href="/volunteer">Volunteer</Link>
        <Link href="/organization">For businesses</Link>
      </nav></div>
      <div className="footer-contact">
        <p className="eyebrow">Contact</p>
        <a href={`mailto:${CONTACT_CONFIG.generalEmail}`} className="text-link">{CONTACT_CONFIG.generalEmail}</a>
        <p><a href="https://www.instagram.com/joinsolvesprint/">@joinsolvesprint</a></p>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} SolveSprint</p>
      <div><Link href="/rules">Rules</Link><Link href="/privacy">Privacy</Link><Link href="/code-of-conduct">Code of conduct</Link><Link href="/accessibility">Accessibility</Link></div>
      <a href="#main-content" className="back-to-top">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </div></footer>;
}
