import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { HomeInteractions } from "@/components/home/HomeInteractions";
import { Wordmark } from "@/components/site-brand";
import { CONTACT_CONFIG, EVENT_CONFIG as event, FORM_CONFIGS, STUDENT_ACTION as action } from "@/lib/site-config";
import { EventSchedule } from "@/components/home/EventSchedule";
import { EventFAQ } from "@/components/home/EventFAQ";
import { BusinessPrint, Sandwich } from "@/components/home/SpotArt";
import "./home.css";

const title = "SolveSprint 2027 | Free high school competition at NC State";
const images = [{ url: "/brand/raleigh-2027.png", width: 1200, height: 630, alt: "SolveSprint, January 30, 2027 at NC State in Raleigh" }];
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
        <summary>Menu</summary>
        <nav aria-label="Mobile">{links}<a href="#people">Organizers</a></nav>
      </details>
    </div>
  </header>;
}

function Opening() {
  return <section className="ss-sky" aria-labelledby="event-title">
    <Image src="/design-concept/assets/raleigh-garden-v1.webp" alt="" priority fill className="ss-painting" />
    <div className="ss-sky-copy">
      <p className="ss-date"><time dateTime="2027-01-30">{event.date}</time></p>
      <h1 id="event-title"><span className="sr-only">SolveSprint. </span>What can you solve<br/> in <span>90 minutes<svg viewBox="0 0 362 22" preserveAspectRatio="none" aria-hidden="true"><path d="M2 17 Q94 -4 231 4 Q309 7 360 16 Q362 19 355 19 Q156 1 4 21Z" fill="currentColor"/></svg></span>?</h1>
      <p className="ss-pitch">A free business competition for high school students<br/> at NC&nbsp;State in Raleigh.</p>
      <div className="ss-actions">
        <SignupLink />
        <a className="ss-sample-link" href="#practice">Try a challenge <ArrowDown size={17} aria-hidden="true"/></a>
      </div>
    </div>
  </section>;
}

function Round() {
  return <section id="about" className="ss-wrap ss-split ss-block">
    <div id="experience">
      <p className="ss-label">How it works</p>
      <h2>Three businesses.<br/>Three rounds.</h2>
      <p>Each round starts with a problem a local business faces. Your team has 90 minutes to work out a solution and explain how the business could use it.</p>
      <p>You might sketch a product, plan a campaign or build a prototype. You don&apos;t need coding skills or competition experience.</p>
      <p>Judges score each round. The team with the highest combined score wins.</p>
      <Link className="ss-link" href="/rules">Read the competition rules <ArrowRight size={17} aria-hidden="true"/></Link>
    </div>
    <aside className="ss-practice" id="practice" aria-labelledby="practice-title">
      <Sandwich />
      <p className="ss-label">Practice challenge</p>
      <h3 id="practice-title">50 sandwiches left.<br/>Two hours to close.</h3>
      <p>A bakery wants to waste less food. If it discounts sandwiches every afternoon, customers might start waiting for the sale.</p>
      <p><strong>You have $100 and a week to try something. What would you do?</strong></p>
      <details><summary>See one possible answer</summary>
        <p>Offer afternoon meeting platters to nearby offices. Spend $30 on samples. For a week, count the sandwiches left at closing and track full-price orders. Did waste fall without hurting regular sales?</p>
      </details>
    </aside>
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
      <p className="ss-label">Meet the organizers</p>
      <h2>Hi, we&apos;re Avighna and Kavish.</h2>
      <p>We&apos;re two students organizing SolveSprint. We asked local business owners what they&apos;d like help with. On January 30, we get to see what other high school students come up with.</p>
      <a className="ss-link" href={"mailto:" + CONTACT_CONFIG.generalEmail}><Mail size={18} aria-hidden="true"/> {CONTACT_CONFIG.generalEmail}</a>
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
        <span>{event.hours}</span><span>Free entry and lunch</span>
        <span>Teams of 2 to 4</span><span>Solo entries welcome</span>
      </div></div>
      <Round />
      <Businesses />
      <div id="the-day"><EventSchedule /></div>
      <div id="questions"><EventFAQ /></div>
      <People />
      <section className="ss-close" id="get-involved">
        <div className="ss-wrap">
          <p className="ss-label">{event.date}</p>
          <h2>See you in Raleigh?</h2>
          <p>{event.venue}<br/>{event.hours}</p>
          <div className="ss-signup"><SignupLink /><p>{action.note}</p></div>
        </div>
      </section>
    </main>
    <footer className="ss-wrap ss-bottom">
      <nav aria-label="Resources">
        <a href="#people">Organizers</a><Link href="/rules">Rules</Link><Link href="/privacy">Privacy</Link>
        <Link href="/code-of-conduct">Code of conduct</Link><Link href="/accessibility">Accessibility</Link>
        <a href={FORM_CONFIGS.volunteer.url || "/volunteer"}>Volunteer</a><a href="#top">Back to top <ArrowUp size={16} aria-hidden="true"/></a>
      </nav>
      <small>© {new Date().getFullYear()} SolveSprint · Skyline reference by <a href="https://www.visitraleigh.com/meetings-and-conventions/convention-services/meeting-planners-digital-marketing-tool-kit/photos-and-video/">Bryan Regan / visitRaleigh.com</a></small>
    </footer>
  </div>;
}
