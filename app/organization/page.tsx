import { EventInfoForm } from "@/components/home/EventInfoForm";
import { EventOverview } from "@/components/home/EventOverview";

export const metadata = { title: "For local businesses | SolveSprint", description: "Bring a real business problem to SolveSprint at NC State University and hear how students in grades 6 to 12 would approach it. We’re planning for three local business challenges." };

export default function ParticipationPage() {
  const benefits = [['Start with a real question.', 'Share a specific problem your organization faces, the context students need, and what a useful outcome could look like.'], ['Make time for curiosity.', 'Introduce your challenge and help students understand your customers, constraints, and priorities.'], ['Hear the next generation.', 'Listen to student teams present their thinking. Offer feedback that helps their ideas take a practical next step.']];
  return <div className="event-site"><header className="site-container subpage-header"><span className="eyebrow">For local businesses</span><h1>A challenge you know.<br /><em>A perspective you don’t.</em></h1><p>Bring a real business problem to SolveSprint at NC State University and hear how students in grades 6 to 12 would approach it. We’re planning for three local business challenges.</p></header>
    <section className="site-container role-benefits" aria-label="What to expect">{benefits.map(([title, description], index) => <div key={title}><span className="eyebrow">0{index + 1}</span><h2>{title}</h2><p>{description}</p></div>)}</section>
    <EventInfoForm initialRole="organization" /><div className="site-container subpage-event"><EventOverview /></div></div>;
}
