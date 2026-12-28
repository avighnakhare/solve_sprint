import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CONTACT_CONFIG, EVENT_CONFIG as event, STUDENT_ACTION as action } from "@/lib/site-config";
import { EventSchedule } from "@/components/home/EventSchedule";
import { EventFAQ } from "@/components/home/EventFAQ";
import { Practice } from "@/components/home/Practice";
import "./home.css";

const title = "SolveSprint 2027 | Student business competition at NC State";
const images = [{ url: "/brand/raleigh-2027.png?v=3", width: 1200, height: 630, alt: "SolveSprint, January 30, 2027 at NC State in Raleigh" }];
export const metadata: Metadata = {
  title, description: event.description, alternates: { canonical: "/" },
  openGraph: { title, description: event.description, images },
  twitter: { card: "summary_large_image", title, description: event.description, images },
};

function SignupLink() {
  return <a className="ss-register" href={action.url}>{action.label}<ArrowRight size={20} aria-hidden="true" /></a>;
}

function Opening() {
  return <section className="ss-opening" aria-labelledby="event-title">
    <div className="ss-photo">
      <Image src="/images/campus/students-collaborating.webp" alt="NC State students working around a table in the Albright Entrepreneurship Garage" priority width={1200} height={863} />
    </div>
    <div className="ss-width">
      <div className="ss-intro">
        <p className="ss-date"><time dateTime="2027-01-30">{event.date}</time><span>{event.hours}</span></p>
        <h1 id="event-title">SolveSprint<br/>at NC State</h1>
        <p className="ss-lead">A free business competition for grades 6 to 12 in Raleigh, NC. Bring friends or meet your team here.</p>
        <SignupLink />
      </div>
    </div>
    <a className="ss-credit" href="https://entrepreneurship.ncsu.edu/news/2025/03/13/the-albright-entrepreneurship-garage-is-a-space-for-collaboration-teamwork-and-more/">NC State students at the Garage · Photo by Lloyd Pugh</a>
  </section>;
}

const businesses = [
  ["Raleigh Denim", "Designs and makes jeans in downtown Raleigh.", "https://raleighdenim.com/"],
  ["Fairview Garden Center", "Grows flowers and plants in its Raleigh nursery.", "https://fairviewgardencenter.com/"],
  ["Trigpoint Systems", "Helps teams spot gaps in how they share information.", "https://www.trigpointsystems.com/"],
];

function Competition() {
  return <section className="ss-width ss-block ss-columns" id="about">
    <div id="experience">
      <h2>How it works</h2>
      <p>Three local businesses each bring a problem they want help solving. In every round, your team of 2 to 4 has 90 minutes to develop an idea and pitch it to judges.</p>
      <p>You might sketch a product or plan a campaign. You can take part even if you&apos;ve never coded or entered a competition.</p>
      <p>The team with the highest total score across all three rounds wins.</p>
      <div className="ss-links">
        <a href="#practice">Try a challenge</a>
        <Link href="/rules">Competition rules</Link>
      </div>
    </div>
    <div id="businesses">
      <h2>Meet the businesses</h2>
      <ul>{businesses.map(([name, about, url]) => <li key={name}>
        <a href={url}>{name} <ArrowUpRight size={19} aria-hidden="true"/></a>
        <p>{about}</p>
      </li>)}</ul>
    </div>
  </section>;
}

function Visit() {
  return <section id="families" className="ss-visit">
    <div className="ss-width ss-columns ss-block">
      <figure>
        <Image src="/images/campus/entrepreneurship-garage.webp" width={1200} height={675} alt="The open seating area inside the Albright Entrepreneurship Garage"/>
        <figcaption>Albright Entrepreneurship Garage · <a href="https://entrepreneurship.ncsu.edu/spaces/garage/">NC State Entrepreneurship</a></figcaption>
      </figure>
      <div id="parking">
        <h2>Getting here</h2>
        <h3>Albright Entrepreneurship Garage</h3>
        <address>Partners I, NC State Centennial Campus<br/>1017 Main Campus Drive, Raleigh, NC 27606</address>
        <p>Enter through the Partners I building. We&apos;ll email registered families the exact meeting point.</p>
        <h3>Parking</h3>
        <p>{event.parking}</p>
        <div className="ss-links">
          <a href={event.parkingMap}>Map to the lot <ArrowUpRight size={16} aria-hidden="true"/></a>
          <a href={event.directions}>NC State directions <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
      </div>
    </div>
  </section>;
}

function People() {
  return <section id="people" className="ss-width ss-block ss-columns">
    <div>
      <h2>Meet the organizers</h2>
      <p>We&apos;re Avighna and Kavish, the two students behind SolveSprint. We asked local business owners what they could use a hand with. Their answers became the challenges you&apos;ll work on in January.</p>
      <p>Have a question about coming to campus or joining a team? Get in touch with us.</p>
      <div className="ss-links">
        <a href={"mailto:" + CONTACT_CONFIG.generalEmail}>{CONTACT_CONFIG.generalEmail}</a>
        <a href="https://www.instagram.com/joinsolvesprint/">Instagram</a>
      </div>
    </div>
    <div className="ss-photos">
      {[["Avighna Khare","avighna-khare"],["Kavish Shah","kavish-shah"]].map(([name, slug]) =>
        <figure key={slug}><Image width={260} height={290} src={"/images/about/" + slug + ".png"} alt="" />
          <figcaption>{name}<span>Co-founder</span></figcaption>
        </figure>)}
    </div>
  </section>;
}

export default function HomePage() {
  return <div className="ss-home" id="top">
    <Opening />
    <Competition />
    <Practice />
    <div id="the-day"><EventSchedule /></div>
    <Visit />
    <div id="questions"><EventFAQ /></div>
    <People />
    <section id="get-involved" className="ss-end">
      <div className="ss-width">
        <div><h2>Join us on January 30</h2>
          <p>{action.note}</p>
        </div>
        <SignupLink />
      </div>
    </section>
  </div>;
}
