"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { CONTACT_CONFIG, FORM_CONFIGS, type FormRole } from "@/lib/site-config";

const audiences: { role: FormRole; label: string; title: string; description: string; action: string }[] = [
  { role: "student", label: "Students", title: "Your perspective belongs here.", description: "Interested in joining the sprint? Share your interest and receive the confirmed date, company announcements, and registration details when they’re ready.", action: "Open student interest form" },
  { role: "organization", label: "Businesses", title: "Bring a problem worth solving.", description: "Help students work on something real. Tell the organizers about your business and a challenge that could use a fresh perspective.", action: "Email the organizers" },
  { role: "volunteer", label: "Volunteers", title: "Help a good idea go further.", description: "Share your experience as a mentor or help the day run smoothly. Let the team know how you’d like to contribute and when you’re available.", action: "Open volunteer interest form" },
];

export function EventInfoForm({ initialRole = "student" }: { initialRole?: FormRole }) {
  const [selected, setSelected] = useState(audiences.findIndex((item) => item.role === initialRole) >= 0 ? audiences.findIndex((item) => item.role === initialRole) : 0);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const audience = audiences[selected];
  const config = FORM_CONFIGS[audience.role];
  const url = config.url || `mailto:${CONTACT_CONFIG.generalEmail}`;
  const external = url.startsWith("http");

  return <section id="get-involved" className="interest-section section-space" aria-labelledby="interest-heading">
    <div className="site-container interest-layout">
      <div className="interest-intro"><span className="eyebrow">04 / Get involved</span>
        <h2 id="interest-heading" className="section-title">Good things<br />start with <em>you.</em></h2>
        <p>Whether you’re bringing an idea, a business challenge, or a little of your time, there’s a way to be part of SolveSprint.</p>
        <a className="text-link" href={`mailto:${CONTACT_CONFIG.generalEmail}`}>Have a question? Say hello <span aria-hidden="true">↗</span></a>
      </div>
      <div className="interest-panel">
        <div role="tablist" aria-label="How you’d like to participate" className="audience-tabs">
          {audiences.map((item, index) => <button key={item.role} id={`${id}-tab-${index}`} role="tab" type="button"
            ref={(element) => { tabRefs.current[index] = element; }}
            aria-selected={selected === index} aria-controls={`${id}-panel`} tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)} onKeyDown={(event) => {
              let next = index;
              if (event.key === "ArrowRight") next = (index + 1) % audiences.length;
              else if (event.key === "ArrowLeft") next = (index - 1 + audiences.length) % audiences.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = audiences.length - 1;
              else return;
              event.preventDefault(); setSelected(next); tabRefs.current[next]?.focus();
            }}>{item.label}</button>)}
        </div>
        <div role="tabpanel" tabIndex={0} id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} className="audience-panel">
          <span className="eyebrow">{audience.role === "student" ? "For high school students" : audience.role === "organization" ? "For local businesses" : "For mentors & helping hands"}</span>
          <h3>{audience.title}</h3><p>{audience.description}</p>
          <a className="button" href={url} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{audience.action}<span aria-hidden="true">↗</span><span className="sr-only">{external ? " (opens in a new tab)" : " (opens your email app)"}</span></a>
          <p className="interest-disclosure">{audience.role === "student" ? "Opens in Google Forms. This is an expression of interest, not a confirmed event registration." : audience.role === "volunteer" ? "Opens in Google Forms. Roles and availability will be confirmed by the organizers." : "Opens your email app. Company participation and challenge briefs are being finalized."}</p>
          <div className="interest-privacy"><span>We use your details to coordinate SolveSprint.</span><Link href="/legal/privacy">Privacy policy ↗</Link></div>
        </div>
      </div>
    </div>
  </section>;
}
