import Link from "next/link";

export function FinalInvitation() {
  return <section className="final-invitation"><div className="site-container invitation-layout">
    <div><span className="eyebrow">The next idea could be yours.</span><h2>See a problem.<br /><em>Start something.</em></h2></div>
    <div><p>Bring your curiosity. Find your people.<br />See what one day can turn into.</p><Link className="button button-light" href="/#get-involved">Register your interest <span aria-hidden="true">↗</span></Link><span className="invitation-note">NC State University · Event date to be announced</span></div>
  </div></section>;
}
