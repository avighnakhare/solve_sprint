import { CONTACT_CONFIG } from "@/lib/site-config";

const questions = [
  { question: "What exactly is SolveSprint?", answer: "SolveSprint is a team competition for high school students at NC State University. Three local businesses each bring a different challenge. Every team competes in all three 90-minute rounds, with a judging period after each round. The scores are added together to decide the grand winner. Prize details are to be announced." },
  { question: "How is the grand winner chosen?", answer: "Judges review and score your team’s solution after each 90-minute business challenge. Your Round 1, Round 2, and Round 3 scores are added together. The team with the highest combined score wins the grand award at the end of the day." },
  { question: "Do I need to know how to code?", answer: "No. The goal is to solve a business problem. Research, design, storytelling, and practical thinking all matter. Your solution could be a proposal, a visual prototype, a campaign, or a working demo." },
  { question: "When and where will it happen?", answer: "The event will take place at NC State University in Raleigh, North Carolina. Tentative hours are 10:00 AM–4:45 PM, including three 90-minute business challenges, a judging period after each round, and grand awards at the end. The date, building, and room are to be announced." },
  { question: "Can I express interest without a team?", answer: "Yes. You can fill out the student interest form on your own. Team size, team formation, and registration instructions will be shared with the final event details." },
  { question: "Which businesses are taking part?", answer: "There will be three local business challenges. The company names and their specific problem briefs are still being finalized and will be announced here." },
  { question: "What does it cost, and what can we win?", answer: "Admission details and prizes are to be announced. We’ll publish them before event registration opens. The team with the highest combined score across all three business challenges wins the grand award." },
  { question: "What should students and families know before signing up?", answer: "The interest form is an early way to hear about the event. It does not reserve a place. Participation requirements, any guardian consent steps, accessibility arrangements, and what to bring will be shared with the final registration information. Contact the organizers with any questions in the meantime." },
];

export function EventFAQ() {
  return <section id="faq" className="faq-section section-space" aria-labelledby="faq-heading"><div className="site-container faq-layout">
    <div><span className="eyebrow">A few good questions</span><h2 id="faq-heading" className="section-title">Glad<br /><em>you asked.</em></h2>
      <p>Still curious about something?</p><a className="text-link" href={`mailto:${CONTACT_CONFIG.generalEmail}`}>Ask the organizers <span aria-hidden="true">↗</span></a>
    </div>
    <div className="faq-list">{questions.map((item) => <details className="faq-item" key={item.question}>
      <summary>{item.question}<span className="faq-toggle" aria-hidden="true" /></summary><p>{item.answer}</p>
    </details>)}</div>
  </div></section>;
}
