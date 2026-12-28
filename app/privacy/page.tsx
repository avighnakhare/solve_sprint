import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalCallout } from "@/components/legal-page";
import { LEGAL_META } from "@/lib/legal-meta";

export const metadata: Metadata = {
  title: "Privacy policy | SolveSprint",
  description:
    "Information on how SolveSprint collects, uses, and protects personal data submitted through interest forms for in-person student innovation events.",
};

const TOC = [
  { id: "s1", label: "1. How the site works" },
  { id: "s2", label: "2. What we collect" },
  { id: "s3", label: "3. How we use your information" },
  { id: "s4", label: "4. Google Forms" },
  { id: "s5", label: "5. Student privacy" },
  { id: "s6", label: "6. Children under 13" },
  { id: "s7", label: "7. How long we keep data" },
  { id: "s8", label: "8. Updates and removal" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy and Trust"
      title="Privacy policy"
      summary="What we collect when you sign up, who can see it and how to ask us to delete it."
      toc={TOC}
      meta={{
        version: LEGAL_META.version,
        effectiveDate: LEGAL_META.effectiveDate,
        lastUpdated: "December 28, 2026",
        contact: LEGAL_META.privacyContact,
        relatedLinks: [
          { href: "/cookie-policy", label: "Cookie Policy" },
          { href: "/terms", label: "Terms of Use" },
          { href: "/security-reporting", label: "Security Reporting" },
          { href: "/legal", label: "Legal & Safety" },
        ],
      }}
    >
      <LegalCallout variant="warning">
        This policy is a draft. Legal review is required before SolveSprint collects registration data or holds an event.
      </LegalCallout>

      <LegalSection id="s1" number={1} title="How the site works">
        <p>
          This policy covers everyone who visits the site or fills out an interest or registration form.
        </p>
        <p>
          This website provides information about in-person events. There are no public accounts or student dashboards. Students submit work and judges score it outside this website.
        </p>
      </LegalSection>

      <LegalSection id="s2" number={2} title="What we collect">
        <p>What you share depends on the form you fill out. The website also records technical details.</p>
        <ul>
          <li>
            <strong>Students:</strong> The registration form asks for the student&apos;s full name, school, grade, contact email, laptop availability, how they heard about SolveSprint, questions for the organizers and registration acknowledgments. For students under 13, the contact email must belong to the parent or guardian.
          </li>
          <li>
            <strong>Organizations:</strong> Contact name, title, organizational email address, organization name and type, and proposed challenge descriptions.
          </li>
          <li>
            <strong>Volunteers and coordinators:</strong> Name, contact email, availability, preferred volunteer roles, and outreach/event experience.
          </li>
          <li>
            <strong>Website visits:</strong> Basic web server request headers, IP address for security logging, and standard HTTPS session metadata.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="s3" number={3} title="How we use your information">
        <p>We use form responses only for these purposes.</p>
        <ul>
          <li>contact students, organizations, and volunteers with event announcements and registration updates;</li>
          <li>evaluate and prepare challenge prompts with host organizations;</li>
          <li>organize team logistics, venue capacity, and volunteer shifts for in-person events; and</li>
          <li>respond directly to inquiries sent to SolveSprint organizers.</li>
        </ul>
        <p>
          SolveSprint does not sell personal data, rent contact lists, or engage in third-party behavioral advertising.
        </p>
      </LegalSection>

      <LegalSection id="s4" number={4} title="Google Forms">
        <p>
          Interest and registration forms offered on SolveSprint may be hosted via Google Forms (operated by Google LLC). When you submit information through an embedded or linked Google Form:
        </p>
        <ul>
          <li>Your submission is processed by Google in accordance with Google&apos;s Privacy Policy and Terms of Service.</li>
          <li>SolveSprint accesses and reviews response data collected in Google Forms for event organization purposes only.</li>
        </ul>
      </LegalSection>

      <LegalSection id="s5" number={5} title="Student privacy">
        <p>
          Only authorized event organizers can see student contact details from registration and interest forms.
        </p>
        <p>
          Any public recognition, photograph, or video recording of a minor student participating in an in-person SolveSprint event requires prior explicit parental or guardian media consent.
        </p>
      </LegalSection>

      <LegalSection id="s6" number={6} title="Children under 13">
        <p>
          Students in grades 6 to 12 can attend. Children under 13 should not submit personal information themselves. A parent or guardian must complete the form on their behalf using the adult&apos;s email. We use that address to contact the adult about participation.
        </p>
      </LegalSection>

      <LegalSection id="s7" number={7} title="How long we keep data">
        <p>
          Form responses and contact inquiry emails are retained only as long as necessary to coordinate upcoming in-person events and fulfill administrative requirements. Participants may request deletion of their contact information at any time.
        </p>
      </LegalSection>

      <LegalSection id="s8" number={8} title="Updates and removal">
        <p>
          To update or delete your contact information or stop receiving event emails, <a href="/legal#contact">contact the organizers</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
