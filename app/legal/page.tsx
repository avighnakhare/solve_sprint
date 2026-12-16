import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTACT_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Rules and policies | SolveSprint",
  description: "Competition rules, safety, accessibility and privacy information for students and families.",
};

const groups = [
  ["Competition day", [
    ["/rules", "Event rules", "Who can compete, how to join a team and how judges score each round."],
    ["/code-of-conduct", "Code of conduct and youth safety", "What we expect from students and adults, and how to report a concern."],
    ["/accessibility", "Accessibility", "Get help with the website or tell us about a barrier."],
  ]],
  ["Your information", [
    ["/privacy", "Privacy policy", "What we collect through forms and how to ask us to remove your details."],
    ["/cookie-policy", "Cookies", "How the website and Google Forms use cookies."],
    ["/security-reporting", "Report a security issue", "How to tell us about a technical issue that could put data at risk."],
  ]],
  ["Terms and ownership", [
    ["/terms", "Terms of use", "Terms for using the site, attending events and volunteering."],
    ["/dmca", "Copyright and student work", "Who owns your work and how to report copyright infringement."],
  ]],
] as const;

export default function LegalHubPage() {
  return (
    <article className="lp-article">
      <header className="lp-header">
        <Link href="/" className="lp-back">← SolveSprint home</Link>
        <h1>Rules and policies</h1>
        <p className="lp-summary">Information for students, families and everyone helping run SolveSprint.</p>
      </header>
      {groups.map(([name, entries]) => (
        <section className="lp-group" key={name}>
          <h2>{name}</h2>
          <div>
            {entries.map(([href, title, description]) => (
              <Link key={href} href={href}>
                <strong>{title}</strong>
                <small>{description}</small>
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      ))}
      <section id="contact" className="lp-contact">
        <h2>Contact the organizers</h2>
        <p>Email <a href={"mailto:" + CONTACT_CONFIG.generalEmail}>{CONTACT_CONFIG.generalEmail}</a> with questions about the event or these policies.</p>
        <p>If someone is in immediate danger, contact local emergency services right away.</p>
      </section>
    </article>
  );
}
