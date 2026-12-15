// Set an explicitly empty registration URL to return to interest-only signup.
const registration = process.env.NEXT_PUBLIC_REGISTRATION_URL?.trim() ??
  "https://docs.google.com/forms/d/e/1FAIpQLScfnJ3H5aKtaEFJi88mbCsfmk_qpGeERSLNoRmpJYWHmiux6g/viewform";
const form = process.env.NEXT_PUBLIC_STUDENT_FORM_URL?.trim();
// The legacy fall survey cannot accept January registrations.
const interest = form?.includes("rwwLtgW6pSrJAxuHA") ? undefined : form;
const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "avighna.khare1@gmail.com";
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://solve-sprint-ncsu.vercel.app";
export const STUDENT_ACTION = {
  label: registration ? "Register free" : interest ? "Join the interest list" : "Join by email",
  url: registration || interest ||
    `mailto:${contact}?subject=SolveSprint%202027%20interest&body=Please%20email%20me%20when%20student%20registration%20opens.%20Thank%20you!`,
  note: registration
    ? "Each student fills out a separate form, even if you're on a team."
    : interest ? "Join the list for registration updates. This doesn't reserve a seat."
      : "Send the email to join the interest list. Registration opens later.",
};

export type EventStatus = "PLANNING" | "INTEREST_OPEN" | "REGISTRATION_OPEN" | "REGISTRATION_CLOSED" | "COMPLETED";
const date = "Saturday, January 30, 2027";
const venue = "NC State University, Raleigh, NC";
export const EVENT_CONFIG = {
  status: (registration ? "REGISTRATION_OPEN" : "INTEREST_OPEN") as EventStatus,
  badgeText: registration ? "Registration open" : "Student interest list open",
  date,
  venue,
  room: "",
  parking: "",
  prizes: "",
  admission: "Free",
  hours: "10:00 AM to 4:45 PM",
  shortTitle: "SolveSprint 2027",
  headline: "A business competition for high school students",
  description: `Compete in teams of 2 to 4 at NC State in Raleigh on ${date}. Tackle three local business challenges. Admission and lunch are free.`,
  dateAndVenueStatus: `${date} at ${venue}`,
  statusNote: STUDENT_ACTION.note,
};

export type ContactPerson = {
  name: string;
  role: string;
  title: string;
  email: string | null;
};

export const CONTACT_CONFIG: {
  avighna: ContactPerson;
  kavish: ContactPerson;
  generalEmail: string | null;
  privacyNotice: string;
} = {
  avighna: {
    name: "Avighna Khare",
    role: "Co-Founder",
    title: "Software Specialist & Marketer",
    email: process.env.NEXT_PUBLIC_AVIGHNA_EMAIL || "avighna.khare1@gmail.com",
  },
  kavish: {
    name: "Kavish Shah",
    role: "Co-Founder",
    title: "Outreach Specialist",
    email: process.env.NEXT_PUBLIC_KAVISH_EMAIL || null,
  },
  generalEmail: contact,
  privacyNotice:
    "We respect your privacy. Contact information is used solely to respond to inquiries regarding SolveSprint student innovation events.",
};

export type FormRole = "student" | "organization" | "volunteer" | "coordinator";

export type FormConfig = {
  role: FormRole;
  label: string;
  buttonText: string;
  url: string | null;
  description: string;
  commitment: string;
  whoItIsFor: string;
  privacyNote: string;
};

export const FORM_CONFIGS: Record<FormRole, FormConfig> = {
  student: {
    role: "student",
    label: STUDENT_ACTION.label,
    buttonText: STUDENT_ACTION.label,
    url: STUDENT_ACTION.url,
    description:
      STUDENT_ACTION.note,
    commitment: "In-person event day + team prep",
    whoItIsFor: "High school students interested in hands-on problem solving, teamwork, and pitch feedback",
    privacyNote: "We use student details to coordinate participation and send event updates.",
  },
  volunteer: {
    role: "volunteer",
    label: "Event Volunteer Interest",
    buttonText: "Fill Volunteer Form",
    url: process.env.NEXT_PUBLIC_VOLUNTEER_FORM_URL || "https://docs.google.com/forms/d/e/1FAIpQLSdegSPqSJDPExL3szxtFmfEmC0Flkre3QbcQHnxnzQOEyLu8g/viewform",
    description:
      "Share your availability and areas of interest to help mentor or run event day logistics. Complete our official volunteer form to get involved.",
    commitment: "3–6 hours on event day",
    whoItIsFor: "Community members, professionals, parents, and university students",
    privacyNote: "Volunteer role assignments depend on event requirements, experience, and background verification.",
  },
  organization: {
    role: "organization",
    label: "Organization Challenge Proposal",
    buttonText: "Email Avighna to Express Interest",
    url: process.env.NEXT_PUBLIC_ORGANIZATION_FORM_URL || "mailto:avighna.khare1@gmail.com?subject=SolveSprint%20Organization%20Interest",
    description:
      "Interested in bringing a community challenge brief or partnering with SolveSprint? Email Avighna Khare directly at avighna.khare1@gmail.com to discuss options.",
    commitment: "Brief preparation + optional presentation attendance",
    whoItIsFor: "Local businesses, startups, nonprofits, universities, and community groups",
    privacyNote: "Direct email inquiry begins a conversation and does not obligate your organization to event hosting.",
  },
  coordinator: {
    role: "coordinator",
    label: "Event Coordinator Application",
    buttonText: "Email Avighna to Express Interest",
    url: process.env.NEXT_PUBLIC_COORDINATOR_FORM_URL || "mailto:avighna.khare1@gmail.com?subject=SolveSprint%20Coordinator%20Interest",
    description:
      "Want to help lead outreach, logistics, or student coordination for SolveSprint? Email Avighna Khare directly at avighna.khare1@gmail.com to get started.",
    commitment: "Ongoing planning + event lead responsibilities",
    whoItIsFor: "Experienced student leaders, educators, and community organizers",
    privacyNote: "Prospective coordinators will be contacted directly to discuss availability and fit.",
  },
};

/** Utility helper for safe form links */
export function getFormLink(role: FormRole): { url: string | null; isAvailable: boolean } {
  const config = FORM_CONFIGS[role];
  return {
    url: config.url,
    isAvailable: Boolean(config.url && config.url.trim().length > 0),
  };
}
