import Image from "next/image";
import { CONTACT_CONFIG } from "@/lib/site-config";
import { EventOverview } from "@/components/home/EventOverview";
import { FinalInvitation } from "@/components/home/FinalInvitation";

export const metadata = { title: "Meet the organizers | SolveSprint", description: "Meet the student founders behind SolveSprint, an innovation day connecting high school students and local businesses at NC State University." };

export default function AboutPage() {
  const founders = [
    { ...CONTACT_CONFIG.avighna, photo: "/images/about/avighna-khare.png", description: "Works on the website, software, and student outreach." },
    { ...CONTACT_CONFIG.kavish, photo: "/images/about/kavish-shah.png", description: "Connects with businesses and community partners to bring real challenges to the event." },
  ];
  return <div className="event-site"><header className="site-container subpage-header"><span className="eyebrow">About SolveSprint</span><h1>Built by students.<br /><em>For what comes next.</em></h1><p>Good ideas don’t have an age requirement. We started SolveSprint to give high school students a chance to work on something that matters outside the classroom.</p></header>
    <div className="site-container"><section className="about-story"><h2 className="section-title">A real problem.<br /><em>A new perspective.</em></h2><div><p>Local businesses know their communities and the problems they face. Students bring a different way of looking at things. SolveSprint puts both in the same room.</p><p>Our event at NC State University will bring together high school teams and three local businesses for a day of problem solving, building, and presenting. The date, room, company names, admission details, and prizes are to be announced.</p></div></section>
    <section className="founder-section"><span className="eyebrow">The people behind the day</span><h2 className="section-title">Meet the organizers.</h2><div className="founder-grid">{founders.map((person) => <article key={person.name} className="founder-profile"><Image src={person.photo} alt={person.name} width={220} height={270} /><div><span className="eyebrow">{person.role}</span><h3>{person.name}</h3><p>{person.description}</p>{person.email && <a className="text-link" href={`mailto:${person.email}`}>Say hello <span aria-hidden="true">↗</span></a>}</div></article>)}</div></section>
    <div className="subpage-event"><EventOverview /></div></div><FinalInvitation /></div>;
}
