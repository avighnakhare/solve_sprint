import Link from "next/link";
import { EVENT_CONFIG, STUDENT_ACTION } from "@/lib/site-config";

export function EventOverview({ standalone = false }: { standalone?: boolean }) {
  return <section id="event-details" className={`event-overview ${standalone ? "event-overview-standalone" : ""}`} aria-labelledby="event-overview-title">
    <div className="event-overview-heading">
      <span className="eyebrow">The next sprint</span>
      <span className="event-status"><span aria-hidden="true" />{EVENT_CONFIG.badgeText}</span>
    </div>
    <div className="event-overview-body">
      <div className="event-overview-intro">
        <h2 id="event-overview-title">SolveSprint<br /><span>at NC State.</span></h2>
        <p>Work through three local business challenges in teams of 2 to 4. Each round lasts 90 minutes.</p>
        <a href={STUDENT_ACTION.url} className="text-link">{STUDENT_ACTION.label} <span aria-hidden="true">↗</span></a>
      </div>
      <dl className="event-details-grid">
        <div><dt>Date</dt><dd>{EVENT_CONFIG.date}</dd></div>
        <div><dt>Location</dt><dd>NC State University<span><Link href="/#families">Directions and parking</Link></span></dd></div>
        <div><dt>Who it’s for</dt><dd>Grades 6 to 12<span>All interests welcome</span></dd></div>
        <div><dt>Admission</dt><dd>{EVENT_CONFIG.admission}<span>Lunch included</span></dd></div>
      </dl>
    </div>
    <p className="event-overview-note">{EVENT_CONFIG.statusNote}</p>
  </section>;
}
