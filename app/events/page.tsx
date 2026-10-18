import { EventOverview } from "@/components/home/EventOverview";
import { EventSchedule } from "@/components/home/EventSchedule";
import { EventFAQ } from "@/components/home/EventFAQ";
import { FinalInvitation } from "@/components/home/FinalInvitation";

export const metadata = { title: "The next event | SolveSprint at NC State", description: "Explore the planned SolveSprint innovation day at NC State University. Event date, room, business names, admission, and prizes to be announced." };

export default function EventsPage() {
  return <div className="event-site"><header className="site-container subpage-header"><span className="eyebrow">The next sprint / Raleigh, NC</span><h1>One day.<br /><em>So many possibilities.</em></h1><p>High school students and three local businesses, coming together at NC State to turn fresh perspectives into practical ideas.</p></header>
    <div className="site-container subpage-event"><EventOverview standalone /></div><EventSchedule /><EventFAQ /><FinalInvitation /></div>;
}
