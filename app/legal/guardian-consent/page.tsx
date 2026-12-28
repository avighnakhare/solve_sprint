import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalCallout } from "@/components/legal-page";
import { LEGAL_META } from "@/lib/legal-meta";

export const metadata: Metadata = {
  title: "Parent or Guardian Consent and Minor Participation | SolveSprint",
  description:
    "How SolveSprint handles guardian approval for participants under 18, consent records, withdrawal rights, and privacy protections for minors.",
};

const TOC = [
  { id: "s1", label: "1. Who needs guardian approval" },
  { id: "s2", label: "2. What consent covers" },
  { id: "s3", label: "3. How approval is obtained" },
  { id: "s4", label: "4. Consent records" },
  { id: "s5", label: "5. Publicity and opt-in permissions" },
  { id: "s6", label: "6. Withdrawing consent" },
  { id: "s7", label: "7. Guardian access and deletion rights" },
  { id: "s8", label: "8. Children under 13" },
  { id: "s9", label: "9. Contacts" },
];

export default function GuardianConsentPage() {
  return (
    <LegalPage
      eyebrow="Participation"
      title="Parent or Guardian Consent and Minor Participation"
      summary="SolveSprint requires a parent or legal guardian to approve participation before a student under 18 may join a team or submit work. This page explains the consent process, what it covers, and how guardians may review, update, or withdraw permission."
      toc={TOC}
      meta={{
        version: LEGAL_META.version,
        effectiveDate: LEGAL_META.effectiveDate,
        lastUpdated: "December 28, 2026",
        contact: LEGAL_META.privacyContact,
        relatedLinks: [
          { href: "/privacy", label: "Privacy Policy" },
          { href: "/rules", label: "Event rules" },
          { href: "/terms", label: "Terms of Use" },
        ],
      }}
    >
      <LegalCallout variant="warning">
        This draft is pending legal review. The guardian approval process still needs to be verified. This page does not grant permission to attend.
      </LegalCallout>

      <LegalSection id="s1" number={1} title="Who needs guardian approval">
        <p>
          Any student under 18 years old must have the affirmative approval of a
          parent or legal guardian before:
        </p>
        <ul>
          <li>joining a team in any SolveSprint challenge;</li>
          <li>submitting work to a challenge;</li>
          <li>appearing in any public recognition or portfolio display; or</li>
          <li>receiving a prize.</li>
        </ul>
        <p>
          A student who is 18 or older may participate without guardian approval
          but must still satisfy all age and eligibility requirements.
        </p>
        <p>
          A parent or guardian must register children under 13. Children under 13 must not submit the form themselves.
        </p>
      </LegalSection>

      <LegalSection id="s2" number={2} title="What consent covers">
        <p>For the Raleigh event, permission to participate covers joining a team, completing challenges and receiving judges&apos; feedback. Follow the in-person permission instructions sent by the organizers. Separate permission is required for publicity as described in section 5.</p>
      </LegalSection>

      <LegalSection id="s3" number={3} title="How approval is obtained">
        <p>Register each student separately. A parent or guardian must complete the form for a student under 13 and use the adult&apos;s email address.</p>
        <p>Submitting the form does not give permission to attend. The organizers will email participation requirements. Students under 18 need parent or guardian permission before taking part.</p>
      </LegalSection>

      <LegalSection id="s4" number={4} title="Consent records">
        <p>Contact the organizers to check a student&apos;s permission status or correct registration details.</p>
      </LegalSection>

      <LegalSection id="s5" number={5} title="Publicity and opt-in permissions">
        <p>
          Public display of a minor student&apos;s name, image, voice, school
          reference, quotation, or challenge work is never automatic. A
          guardian must provide separate, affirmative permission that identifies:
        </p>
        <ul>
          <li>the exact content to be displayed;</li>
          <li>where it may appear (SolveSprint website, press release, social media, etc.);</li>
          <li>the duration of the permission; and</li>
          <li>how to withdraw permission for future use.</li>
        </ul>
        <p>
          Refusing publicity permission will not reduce a student&apos;s score,
          disqualify an otherwise eligible team, or affect prize eligibility.
        </p>
        <p>
          Withdrawal of publicity permission cannot always remove copies already
          lawfully printed or shared by a third party, but SolveSprint will stop
          new use within a reasonable period after receiving a written withdrawal.
        </p>
      </LegalSection>

      <LegalSection id="s6" number={6} title="Withdrawing consent">
        <p>
          A guardian may withdraw participation consent at any time by
          contacting{" "}
          {LEGAL_META.privacyContact ? (
            <a href={`mailto:${LEGAL_META.privacyContact}`}>{LEGAL_META.privacyContact}</a>
          ) : (
            <a href="/legal#contact">SolveSprint</a>
          )}
          .
        </p>
        <p>
          Withdrawal will deactivate the student&apos;s ability to join teams
          and submit work. It will not automatically invalidate challenge
          participation already completed in good faith before withdrawal.
          Submitted work that was accepted before withdrawal may be retained for
          challenge integrity, dispute resolution, legal compliance, or safety
          purposes as described in the Privacy Policy.
        </p>
        <p>
          If a student turns 18 while participating, guardian approval is no
          longer required for ongoing participation.
        </p>
      </LegalSection>

      <LegalSection id="s7" number={7} title="Guardian access and deletion rights">
        <p>
          A verified guardian may request:
        </p>
        <ul>
          <li>access to a description of the personal information SolveSprint holds about their minor child;</li>
          <li>correction of inaccurate information;</li>
          <li>deletion of the student&apos;s personal information, subject to retention required for legal compliance and challenge integrity; and</li>
          <li>a copy of the consent record.</li>
        </ul>
        <p>
          SolveSprint will verify the guardian&apos;s identity and relationship
          before responding to these requests. Contact{" "}
          {LEGAL_META.privacyContact ? (
            <a href={`mailto:${LEGAL_META.privacyContact}`}>{LEGAL_META.privacyContact}</a>
          ) : (
            <a href="/legal#contact">SolveSprint</a>
          )}{" "}
          to make a request.
        </p>
      </LegalSection>

      <LegalSection id="s8" number={8} title="Children under 13">
        <p>Students under 13 in grades 6 and up can participate. A parent or guardian must provide registration information on their behalf. Please <a href="/legal#contact">contact the organizers</a> if a child under 13 submitted their own information.</p>
      </LegalSection>

      <LegalSection id="s9" number={9} title="Contacts">
        <p>
          Privacy and guardian requests:{" "}
          {LEGAL_META.privacyContact ? (
            <a href={`mailto:${LEGAL_META.privacyContact}`}>{LEGAL_META.privacyContact}</a>
          ) : (
            <a href="/legal#contact">Contact SolveSprint</a>
          )}
        </p>
        <p>
          Youth safety concerns:{" "}
          {LEGAL_META.safetyContact ? (
            <a href={`mailto:${LEGAL_META.safetyContact}`}>{LEGAL_META.safetyContact}</a>
          ) : (
            <a href="/legal#contact">Contact SolveSprint</a>
          )}
        </p>
        <p>
          If anyone is in immediate danger, contact local emergency services.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
