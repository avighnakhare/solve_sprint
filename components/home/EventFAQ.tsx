import { CONTACT_CONFIG, EVENT_CONFIG as event, STUDENT_ACTION } from "@/lib/site-config";

const answers = [
  ["Who can compete?", "Students in grades 6 to 12. If you're under 13, a parent or guardian must register you using their own email. Everyone under 18 needs permission to attend."],
  ["Can I come on my own?", "Yes. We'll help you find teammates at the event. You can also bring a team of 2 to 4."],
  ["How do I sign up?", event.status === "REGISTRATION_OPEN"
    ? <><a className="ss-link" href={STUDENT_ACTION.url}>Fill out the registration form</a> once per student, even if you already have a team. Wait for an email from the organizers confirming your spot.</>
    : STUDENT_ACTION.note],
  ["What will the judges look for?", "Show that you understand the problem. Back up your idea with evidence and explain how the business could put it into practice. Judges also consider originality and how clearly you present your work."],
  ["Can I use AI?", "Only when the challenge allows it. Explain how you used it, check your sources and do your own analysis."],
  ["What should I bring?", "Bring a charged laptop and a charger if you have them. If you need help with equipment, contact us beforehand."],
] as const;

export function EventFAQ() {
  return <div className="ss-families">
    <div className="ss-wrap ss-block ss-split">
      <section id="families">
        <p className="ss-label">For families</p>
        <h2>Plan your Saturday</h2>
        <p>Students under 18 need permission to attend. A parent or guardian must register anyone under 13 with the adult&apos;s email address.</p>
        <p><strong>{event.date}</strong><br/>{event.hours}<br/>{event.venue}</p>
        <p>{event.room || "We'll post the meeting point and parking details here once they're confirmed."} {event.parking}</p>
        <p>Admission is free. Lunch includes pizza, chips and soda. For questions about allergies, accessibility or supervision, please contact us before the event.</p>
        <a className="ss-link" href={"mailto:" + CONTACT_CONFIG.generalEmail}>Email the organizers</a>
      </section>
      <section id="faq" aria-label="Frequently asked questions">
        <h2 className="ss-label">Common questions</h2>
        {answers.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
    </div>
  </div>;
}
