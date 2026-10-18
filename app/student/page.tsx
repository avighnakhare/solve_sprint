import { EventInfoForm } from "@/components/home/EventInfoForm";
import { EventOverview } from "@/components/home/EventOverview";

export const metadata = { title: "For high school students | SolveSprint", description: "Work with other students on a real problem from a local business. Build something tangible, present your thinking, and discover what you can do in a day." };

export default function ParticipationPage() {
  const benefits = [['Bring your strengths.', 'Research, design, writing, presenting, and coding all have a place. You don’t need technical experience to contribute.'], ['Work on something real.', 'Hear a problem directly from a local business and develop a solution that responds to its actual needs.'], ['Make your thinking visible.', 'Leave with something you can explain: a proposal, prototype, campaign, or demo built with your team.']];
  return <div className="event-site"><header className="site-container subpage-header"><span className="eyebrow">For high school students</span><h1>Big ideas start<br /><em>with a fresh perspective.</em></h1><p>Work with other students on a real problem from a local business. Build something tangible, present your thinking, and discover what you can do in a day.</p></header>
    <section className="site-container role-benefits" aria-label="What to expect">{benefits.map(([title, description], index) => <div key={title}><span className="eyebrow">0{index + 1}</span><h2>{title}</h2><p>{description}</p></div>)}</section>
    <EventInfoForm initialRole="student" /><div className="site-container subpage-event"><EventOverview /></div></div>;
}
