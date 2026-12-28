import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalCallout } from "@/components/legal-page";
import { LEGAL_META } from "@/lib/legal-meta";

export const metadata: Metadata = {
  title: "Event rules | SolveSprint",
  description:
    "Participation standards, team formation, skill-based judging rubrics, original work requirements, and competition rules for SolveSprint in-person student innovation events.",
};

const TOC = [
  { id: "s1", label: "1. Free entry" },
  { id: "s2", label: "2. Who can compete" },
  { id: "s3", label: "3. Joining a team" },
  { id: "s4", label: "4. Original work and AI" },
  { id: "s5", label: "5. Submitting your work" },
  { id: "s6", label: "6. How judging works" },
  { id: "s7", label: "7. Fair play" },
  { id: "s8", label: "8. Ownership and portfolios" },
  { id: "s9", label: "9. Photos and videos" },
  { id: "s10", label: "10. Questions about the rules" },
];

export default function RulesPage() {
  return (
    <LegalPage
      eyebrow="Participation"
      title="Event rules"
      summary="Who can enter, how teams compete and how judges decide the winner."
      toc={TOC}
      meta={{
        version: LEGAL_META.version,
        effectiveDate: LEGAL_META.effectiveDate,
        lastUpdated: "December 28, 2026",
        contact: LEGAL_META.legalContact,
        relatedLinks: [
          { href: "/terms", label: "Terms of Use" },
          { href: "/privacy", label: "Privacy Policy" },
          { href: "/code-of-conduct", label: "Code of Conduct" },
          { href: "/legal", label: "Legal & Safety" },
        ],
      }}
    >
      <LegalCallout>Each business may add criteria to its challenge. Read the brief before you start each round.</LegalCallout>

      <LegalSection id="s1" number={1} title="Free entry">
        <p>Teams compete on skill. You don&apos;t have to pay or buy anything to compete or receive recognition.</p>
      </LegalSection>

      <LegalSection id="s2" number={2} title="Who can compete">
        <p>Students in grades 6 to 12 can compete. If you&apos;re under 13, a parent or guardian must register you using their own email address. If you&apos;re under 18, you need permission from a parent or legal guardian to attend.</p>
      </LegalSection>

      <LegalSection id="s3" number={3} title="Joining a team">
        <p>Register on your own or with a team of 2 to 4. If you sign up alone, we&apos;ll match you with teammates before or during orientation.</p>
      </LegalSection>

      <LegalSection id="s4" number={4} title="Original work and AI">
        <p>Your team must create its own work during the event. This includes slides, prototypes, recommendations and the solution you present.</p>
        <p>You can use AI for research or drafting only if the challenge allows it. Explain how you used it. Your team must do the analysis and deliver the pitch.</p>
      </LegalSection>

      <LegalSection id="s5" number={5} title="Submitting your work">
        <p>You have 90 minutes per round. Each challenge brief tells you what to submit and how to send it.</p>
      </LegalSection>

      <LegalSection id="s6" number={6} title="How judging works">
        <p>Qualified judges use a shared rubric to assess how well you understand the problem, whether your idea could work, the evidence behind it, its originality and how clearly you present it. The team with the highest combined score across all three rounds wins.</p>
      </LegalSection>

      <LegalSection id="s7" number={7} title="Fair play">
        <p>Compete honestly. Treat other students, volunteers, hosts and judges with respect. Plagiarism, disruptive behavior or harassment results in immediate disqualification.</p>
      </LegalSection>

      <LegalSection id="s8" number={8} title="Ownership and portfolios">
        <p>Your team owns the original work it creates during the event. You can include it in portfolios, resumes and college applications.</p>
      </LegalSection>

      <LegalSection id="s9" number={9} title="Photos and videos">
        <p>Before anyone photographs or records video of a student under 18 at the event, a parent or guardian must give explicit permission.</p>
      </LegalSection>

      <LegalSection id="s10" number={10} title="Questions about the rules">
        <p>Event coordinators enforce these rules. If you have a question, <a href="/legal#contact">contact the organizers</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}
