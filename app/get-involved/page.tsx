import { EventInfoForm } from "@/components/home/EventInfoForm";
import { EventOverview } from "@/components/home/EventOverview";

export const metadata = { title: "Get involved | SolveSprint", description: "Find student registration details, bring a business challenge or volunteer at SolveSprint in Raleigh." };

export default function GetInvolvedPage() {
  return <div className="event-site"><header className="site-container subpage-header"><span className="eyebrow">Get involved</span><h1>There’s a place<br /><em>for your perspective.</em></h1><p>Students, businesses, and volunteers make this day possible. Choose how you’d like to take part below.</p></header><EventInfoForm /><div className="site-container subpage-event"><EventOverview /></div></div>;
}
