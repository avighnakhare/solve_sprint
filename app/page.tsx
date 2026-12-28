import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Mail, Instagram, CalendarDays, Clock3, Users, Pizza, UserPlus, Menu } from "lucide-react";
import { HomeInteractions } from "@/components/home/HomeInteractions";
import { Wordmark } from "@/components/site-brand";
import { CONTACT_CONFIG, EVENT_CONFIG as event, STUDENT_ACTION as action } from "@/lib/site-config";
import { EventSchedule } from "@/components/home/EventSchedule";
import { EventFAQ } from "@/components/home/EventFAQ";
import { BusinessPrint } from "@/components/home/SpotArt";
import { Practice } from "@/components/home/Practice";
import "./home.css";

const title = "SolveSprint 2027 | Free business competition for grades 6 to 12";
const images = [{ url: "/brand/raleigh-2027.png?v=2", width: 1200, height: 630, alt: "SolveSprint, January 30, 2027 at NC State in Raleigh" }];
export const metadata: Metadata = {
  title,
  description: event.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: event.description, images },
  twitter: { card: "summary_large_image", title, description: event.description, images },
};

const nav = [
  ["about", "How it works"], ["businesses", "Businesses"], ["schedule", "Schedule"],
  ["families", "For families"], ["faq", "FAQ"],
];

function SignupLink() {
  return <a className="ss-cta" href={action.url}>{action.label}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}

function Navigation() {
  const links = nav.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>);
  return <header className="ss-mast">
    <div className="ss-wrap">
      <a className="ss-logo" href="#top" aria-label="SolveSprint home"><Wordmark priority /></a>
      <nav className="ss-wide" aria-label="Main">{links}</nav>
      {event.status === "REGISTRATION_OPEN" ? <SignupLink /> : <a className="ss-cta" href="#get-involved">Get updates</a>}
      <details className="ss-mobile-menu">
        <summary><Menu size={26} aria-hidden="true"/><span className="sr-only">Menu</span></summary>
        <nav aria-label="Mobile">{links}<a href="#people">Organizers</a></nav>
      </details>
    </div>
  </header>;
}

function Opening() {
  return <section className="ss-hero ss-wrap" aria-labelledby="event-title">
    <div className="ss-copy">
      <p className="ss-date"><CalendarDays size={19} aria-hidden="true"/><time dateTime="2027-01-30">{event.date}</time></p>
      <h1 id="event-title"><span className="sr-only">SolveSprint. </span>What can<br/> you solve in<br/> <em>90 minutes?<svg viewBox="0 0 490 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 17Q184 -12 482 12L487 18Q250 4 7 24Z" fill="#ffbd22"/></svg></em></h1>
      <p className="ss-pitch">A free business competition for <strong>grades 6 to 12</strong> at <strong>NC State University</strong> in Raleigh, NC.</p>
      <div className="ss-actions">
        <SignupLink />
        <a className="ss-sample-link" href="#practice">Try a challenge <ArrowDown size={18} aria-hidden="true"/></a>
      </div>
    </div>
    <Image src="/brand/sprinter.svg" alt="" priority width={610} height={530} className="ss-runner" />
  </section>;
}

function Round() {
  return <section id="about" className="ss-wrap ss-split ss-block">
    <div id="experience">
      <p className="ss-label">How it works</p>
      <h2>Three businesses.<br/>Three rounds.</h2>
      <p>A local business gives you a problem it&apos;s trying to solve. You and your teammates have 90 minutes to come up with an idea and pitch it.</p>
      <p>Sketch a product, plan a campaign or build a prototype. Each business will tell you what to turn in. You don&apos;t need coding skills or competition experience.</p>
      <p>After three rounds, the team with the highest combined score wins.</p>
      <Link className="ss-link" href="/rules">Read the competition rules <ArrowRight size={17} aria-hidden="true"/></Link>
    </div>
    <Practice />
  </section>;
}

const companies = [
  ["Trigpoint Systems, LLC", "Helps teams spot where information gets lost when work changes hands."],
  ["Raleigh Denim", "Makes jeans and other clothing in Raleigh, from the first cut of fabric to the last stitch."],
  ["Fairview Garden Center", "A family-owned garden center that helps customers choose plants and care for them at home."],
];

function Businesses() {
  return <section id="businesses" className="ss-green">
    <div className="ss-wrap ss-block">
      <p className="ss-label">The 2027 lineup</p>
      <h2>Meet the businesses</h2>
      <p>Every team takes on all three challenges. You&apos;ll get the details on competition day.</p>
      <dl>{companies.map(([name, copy], index) => <div key={name}>
        <dt><BusinessPrint index={index}/>{name}</dt><dd>{copy}</dd>
      </div>)}</dl>
    </div>
  </section>;
}

function People() {
  return <section id="people" className="ss-wrap ss-block ss-split">
    <div>
      <p className="ss-label">Student organizers</p>
      <h2>Meet Avighna and Kavish</h2>
      <p>We asked local business owners what they could use a hand with. Their answers became the three challenges you&apos;ll tackle in Raleigh. Have a question before you sign up? Send us a note.</p>
      <a className="ss-link" href={"mailto:" + CONTACT_CONFIG.generalEmail}><Mail size={18} aria-hidden="true"/> {CONTACT_CONFIG.generalEmail}</a>
      <a className="ss-link" href="https://www.instagram.com/joinsolvesprint/"><Instagram size={18} aria-hidden="true"/> @joinsolvesprint</a>
    </div>
    <div className="ss-pair">
      {[["Avighna Khare","avighna-khare"],["Kavish Shah","kavish-shah"]].map(([name, slug]) =>
        <figure key={slug}><Image width={186} height={202} src={"/images/about/" + slug + ".png"} alt="" />
          <figcaption>{name}<small>Co-founder</small></figcaption>
        </figure>)}
    </div>
  </section>;
}

export default function HomePage() {
  return <div className="ss-home" id="top">
    <HomeInteractions />
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main">
      <Opening />
      <div className="ss-facts"><div className="ss-wrap">
        <span><Clock3 aria-hidden="true"/>{event.hours}</span><span><Pizza aria-hidden="true"/>Free lunch</span>
        <span><Users aria-hidden="true"/>Teams of 2 to 4</span><span><UserPlus aria-hidden="true"/>Solo entries welcome</span>
      </div></div>
      <Round />
      <Businesses />
      <div id="the-day"><EventSchedule /></div>
      <div id="questions"><EventFAQ /></div>
      <People />
      <section className="ss-close" id="get-involved">
        <div className="ss-wrap">
          <p className="ss-label">{event.date}</p>
          <h2>Ready to join us?</h2>
          <p>{event.venue}<br/>{event.hours}</p>
          <div className="ss-signup"><p>{action.note}</p><SignupLink /></div>
        </div>
      </section>
    </main>
    <footer className="ss-wrap ss-bottom">
      <nav aria-label="Resources">
        <a href="#people">Organizers</a><Link href="/rules">Rules</Link><Link href="/privacy">Privacy</Link>
        <Link href="/code-of-conduct">Code of conduct</Link><Link href="/accessibility">Accessibility</Link>
        <Link href="/volunteer">Volunteer</Link><a href="#top">Back to top <ArrowUp size={16} aria-hidden="true"/></a>
      </nav>
      <small>© {new Date().getFullYear()} SolveSprint · A student-led event in Raleigh, NC</small>
    </footer>
  </div>;
}
