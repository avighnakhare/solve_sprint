import { CONTACT_CONFIG, EVENT_CONFIG as event, STUDENT_ACTION } from "@/lib/site-config";

const answers = [
  ["Who can compete?", "Students in grades 6 to 12. If you're under 13, a parent or guardian must register you using their own email. Everyone under 18 needs permission to attend."],
  ["Can I come on my own?", "Yes. We'll set aside time before the first round to help you find teammates. You can also come with a team of 2 to 4."],
  ["How do I sign up?", event.status === "REGISTRATION_OPEN"
    ? <><a href={STUDENT_ACTION.url}>Fill out the registration form</a> once per student, even if you already have a team. Wait for an email from the organizers confirming your spot.</>
    : STUDENT_ACTION.note],
  ["What's included?", "Entry and lunch are free. We'll have pizza, chips and soda. Please contact us before the event about allergies or dietary needs."],
  ["What should I bring?", "Bring a charged laptop and a charger if you have them. If you need help with equipment, email us before the event."],
  ["How will judges score our pitch?", "Explain the problem, back up your idea with evidence and show how the business could put it into practice. Judges also consider originality and how clearly you present your work."],
  ["Can I use AI?", "Only when the challenge allows it. Explain how you used it, check your sources and do your own analysis."],
] as const;

export function EventFAQ() {
  return <section id="faq" className="ss-width ss-columns ss-block">
    <div>
      <h2>Questions from students and families</h2>
      <p>For help with registration, accessibility or supervision, please <a href={"mailto:" + CONTACT_CONFIG.generalEmail}>email the organizers</a>.</p>
    </div>
    <div>{answers.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </section>;
}
