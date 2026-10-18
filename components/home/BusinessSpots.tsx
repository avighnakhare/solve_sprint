import { CONTACT_CONFIG } from "@/lib/site-config";

export function BusinessSpots() {
  return <section id="businesses" className="business-section section-space" aria-labelledby="business-heading">
    <div className="site-container">
      <div className="section-topline"><span className="eyebrow">02 / The challenges</span><span className="section-aside">Local perspectives. New possibilities.</span></div>
      <div className="business-heading-row">
        <h2 className="section-title" id="business-heading">Three businesses.<br /><em>Three rounds.</em></h2>
        <p>Local business owners bring the problems they’re working through. You bring the perspective they haven’t heard yet.</p>
      </div>
      <div className="business-grid">
        <div className="business-list">
          {["01", "02", "03"].map((number) => <article className="business-row" key={number}>
            <span className="business-number">{number}</span>
            <div><h3>Business {Number(number)}</h3><p>Company &amp; challenge to be announced</p></div>
            <span className="business-status">Announcement soon</span>
          </article>)}
          <p className="business-list-note">The three company names and their challenge briefs will be published once finalized.</p>
        </div>
        <aside className="award-feature">
          <span className="eyebrow">The big finish</span>
          <span className="award-numeral" aria-hidden="true">01</span>
          <h3>Overall<br />winning team.</h3>
          <p>Every team competes in all three business challenges. The three round scores are added together, and the highest total wins the grand award. Prizes are to be announced.</p>
          <span className="award-footnote">Bring an idea worth building.</span>
        </aside>
      </div>
      <div className="business-contact"><p>Have a business challenge students could help solve?</p><a className="text-link" href={`mailto:${CONTACT_CONFIG.generalEmail}?subject=SolveSprint%20Business%20Challenge`}>Let’s talk about it <span aria-hidden="true">↗</span></a></div>
    </div>
  </section>;
}
