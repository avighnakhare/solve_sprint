import { CalendarPlus } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/site-config";

export const TENTATIVE_SCHEDULE = [
  ["10:00 AM", "Welcome and rules"],
  ["10:15 AM", "Find your team"],
  ["10:30 AM", "Round 1"],
  ["12:00 PM", "Lunch and judging"],
  ["12:30 PM", "Round 2"],
  ["2:00 PM", "Break and judging"],
  ["2:30 PM", "Round 3"],
  ["4:00 PM", "Final judging"],
  ["4:30 PM", "Awards"],
  ["4:45 PM", "Pickup"],
];

export function EventSchedule() {
  return <section id="schedule" className="ss-wrap ss-block ss-split">
    <div>
      <p className="ss-label">Tentative schedule</p>
      <h2>Competition day</h2>
      <p><strong>{EVENT_CONFIG.date}</strong><br/>{EVENT_CONFIG.venue}</p>
      <p>Each round lasts 90 minutes. You&apos;ll stay with the same teammates all day.</p>
      <a className="ss-calendar" href="/solvesprint.ics" download="SolveSprint-2027.ics"><CalendarPlus size={19} aria-hidden="true" />Add to calendar</a>
    </div>
    <ol>{TENTATIVE_SCHEDULE.map(([time, title]) => <li key={time} className={title.startsWith("Round") ? "ss-round" : undefined}>
      <span>{time}</span><strong>{title}</strong>
    </li>)}</ol>
  </section>;
}
