import { EventInfoForm } from "@/components/home/EventInfoForm";
import { EventOverview } from "@/components/home/EventOverview";

export const metadata = { title: "For mentors & volunteers | SolveSprint", description: "Support students in grades 6 to 12 as they take on real challenges at NC State University. Mentoring, event logistics, and a welcoming room all make a difference." };

export default function ParticipationPage() {
  const benefits = [['Be a sounding board.', 'Help students ask useful questions and think through their approach while keeping their ideas their own.'], ['Help the day run well.', 'Support arrivals, team coordination, and the practical details that let students focus on their work.'], ['Share what you know.', 'Bring your experience in business, design, technology, or community work. Volunteer roles will be confirmed by the organizers.']];
  return <div className="event-site"><header className="site-container subpage-header"><span className="eyebrow">For mentors & volunteers</span><h1>Give a little time.<br /><em>Help an idea grow.</em></h1><p>Support students in grades 6 to 12 as they take on real challenges at NC State University. Mentoring, event logistics, and a welcoming room all make a difference.</p></header>
    <section className="site-container role-benefits" aria-label="What to expect">{benefits.map(([title, description], index) => <div key={title}><span className="eyebrow">0{index + 1}</span><h2>{title}</h2><p>{description}</p></div>)}</section>
    <EventInfoForm initialRole="volunteer" /><div className="site-container subpage-event"><EventOverview /></div></div>;
}
