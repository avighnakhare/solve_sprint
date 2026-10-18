import Link from "next/link";

export default function NotFound() {
  return <section className="site-container system-state"><div className="system-state__inner">
    <p className="eyebrow">404 / Page not found</p>
    <h1>This page took<br /><em>a different direction.</em></h1>
    <span>The link may have moved. Find your way back to the next SolveSprint.</span>
    <div><Link href="/" className="button">Back to the event <span aria-hidden="true">↗</span></Link><Link href="/events" className="text-link">View event details <span aria-hidden="true">↗</span></Link></div>
  </div></section>;
}
