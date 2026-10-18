import { Experience } from "@/components/home/Experience";
import { EventSchedule } from "@/components/home/EventSchedule";
import { FinalInvitation } from "@/components/home/FinalInvitation";

export const metadata = { title: "How it works | SolveSprint", description: "Compete in three 90-minute business challenges at NC State. Judges score each round, and the combined total decides the grand winner. No coding experience required." };

export default function HowItWorksPage() {
  return <div className="event-site"><header className="site-container subpage-header"><span className="eyebrow">How it works</span><h1>Start with a question.<br /><em>Make something of it.</em></h1><p>SolveSprint brings the energy of a hackathon to real business problems. You don’t have to be a coder. You just need to be curious.</p></header><div className="subpage-body"><Experience /></div><EventSchedule /><FinalInvitation /></div>;
}
