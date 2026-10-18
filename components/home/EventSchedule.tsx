import React from "react";

export interface ScheduleItem {
  time: string;
  phase: string;
  title: string;
  description: string;
  tag?: string;
  isSpecial?: boolean;
}

export const TENTATIVE_SCHEDULE: ScheduleItem[] = [
  {
    time: "10:00 – 10:15 AM",
    phase: "Kickoff",
    title: "Welcome to SolveSprint",
    description: "Meet the organizers and learn how the three business challenges and round-by-round scoring will work.",
    tag: "Welcome",
  },
  {
    time: "10:15 – 10:25 AM",
    phase: "Team Up",
    title: "Find your team",
    description: "Join a team of 2–4 students. Your team will compete in all three business challenges.",
    tag: "10 Mins",
  },
  {
    time: "10:30 AM – 12:00 PM",
    phase: "Sprint 1",
    title: "Round 1: Business 1",
    description: "Take on the first business’s challenge. Your team has 90 minutes to develop and finish its solution for this round.",
    tag: "90-minute round",
    isSpecial: true,
  },
  {
    time: "12:00 – 12:30 PM",
    phase: "Round 1 scoring",
    title: "Round 1 judging & lunch",
    description: "Judges review and score each team’s solution to Business 1’s challenge while students break for lunch.",
    tag: "Round 1 scoring",
  },
  {
    time: "12:30 – 2:00 PM",
    phase: "Sprint 2",
    title: "Round 2: Business 2",
    description: "A new business brings a new challenge. Your team gets another 90 minutes to develop a solution for Business 2.",
    tag: "90-minute round",
    isSpecial: true,
  },
  {
    time: "2:00 – 2:30 PM",
    phase: "Round 2 scoring",
    title: "Round 2 judging",
    description: "Judges review and score each team’s solution to Business 2’s challenge before the final round begins.",
    tag: "Round 2 scoring",
  },
  {
    time: "2:30 – 4:00 PM",
    phase: "Sprint 3",
    title: "Round 3: Business 3",
    description: "Take on the third business’s challenge. Your team has 90 minutes to develop its solution for the final round.",
    tag: "90-minute round",
    isSpecial: true,
  },
  {
    time: "4:00 – 4:30 PM",
    phase: "Round 3 scoring",
    title: "Round 3 judging",
    description: "Judges score each team’s solution to Business 3’s challenge, then add the scores from all three rounds.",
    tag: "Round 3 scoring",
  },
  {
    time: "4:30 – 4:45 PM",
    phase: "Finale",
    title: "Grand awards & wrap-up",
    description: "The team with the highest combined score across all three business challenges wins the grand award. Prize details are to be announced.",
    tag: "Awards",
    isSpecial: true,
  },
];

export function EventSchedule() {
  return (
    <section id="schedule" className="schedule-section section-space" aria-labelledby="schedule-heading">
      <div className="site-container schedule-layout">
        <div className="schedule-intro">
          <span className="eyebrow">03 / The Day</span>
          <h2 className="section-title" id="schedule-heading">
            Tentative<br /><em>Schedule.</em>
          </h2>
          <p>Every team takes on all three businesses, with 90 minutes per challenge. Judges score each round separately. The three scores are added together to decide the grand winner.</p>
          <span className="schedule-note">
            10:00 AM – 4:45 PM<br />
            <strong>Three business challenges · Three scores · One grand winner</strong>
          </span>
        </div>

        <ol className="schedule-list">
          {TENTATIVE_SCHEDULE.map((item, index) => (
            <li className={`schedule-row ${item.isSpecial ? "is-special-stage" : ""}`} key={item.time}>
              <span className="schedule-number">0{index + 1}</span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
                  <span className="eyebrow" style={{ color: "#b93b2c", fontWeight: 700 }}>{item.time}</span>
                  {item.tag && (
                    <span style={{ fontSize: "11px", fontWeight: 700, padding: "2px 8px", borderRadius: "12px", background: "#f8d987", border: "1px solid #b93b2c", color: "#6c2e25" }}>
                      {item.tag}
                    </span>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
