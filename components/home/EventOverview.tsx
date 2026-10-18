import Link from "next/link";
import { EVENT_CONFIG } from "@/lib/site-config";

export function EventOverview({ standalone = false }: { standalone?: boolean }) {
  return <section id="event-details" className={`event-overview ${standalone ? "event-overview-standalone" : ""}`} aria-labelledby="event-overview-title">
    <div className="event-overview-heading">
      <span className="eyebrow">The next sprint</span>
      <span className="event-status"><span aria-hidden="true" />Interest open · Event in planning</span>
    </div>
    <div className="event-overview-body">
      <div className="event-overview-intro">
        <h2 id="event-overview-title">SolveSprint<br /><span>at NC State.</span></h2>
        <p>A day of fresh thinking, hands-on teamwork, and real challenges from three local businesses.</p>
        <Link href="/#get-involved" className="text-link">Register your interest <span aria-hidden="true">↗</span></Link>
      </div>
      <dl className="event-details-grid">
        <div><dt>Date &amp; time</dt><dd>{EVENT_CONFIG.date}</dd></div>
        <div><dt>Location</dt><dd>NC State University<span>Building &amp; room to be announced</span></dd></div>
        <div><dt>Who it’s for</dt><dd>High school students<span>All interests welcome</span></dd></div>
        <div><dt>Admission &amp; prizes</dt><dd>To be announced<span>Details before registration opens</span></dd></div>
      </dl>
    </div>
    <p className="event-overview-note">We’re finalizing the details. The interest form is open; event registration will follow.</p>
  </section>;
}
