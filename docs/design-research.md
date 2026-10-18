# SolveSprint: credibility research and design decisions

Research reviewed October 15, 2026. This document explains the redesign; it is not visitor-facing website copy.

## What was making the old page feel unreliable

The issue was more than visual taste. The page displayed a hard-coded attendance count, a capacity claim, unverified dates, placeholder companies, and prizes that had not been decided. Its registration flow saved entries only in the visitor’s browser but said that a ticket and lunch reservation were confirmed. The NC State mark was an invented SVG. Repeated emojis, floating stickers, thick outlines, offset shadows, and competing promotional badges made those claims harder to assess.

The owner confirmed that the campus is NC State University and that three local businesses will bring challenges for high school students. The date, building and room, business identities, admission details, and prizes remain to be announced. The design preserves that distinction everywhere it presents event details.

## Findings and how they shaped the implementation

### 1. Professional appearance is only one part of trust

[Nielsen Norman Group — Trustworthiness in Web Design: 4 Credibility Factors](https://www.nngroup.com/articles/trustworthy-design/) identifies design quality, upfront disclosure, comprehensive information, and connection to the wider web as recurring credibility factors. Its research supports a coherent visual system and clear expectations, rather than treating attractive decoration as proof of legitimacy.

Applied: restrained colors, readable navigation, consistent spacing, actual organizer contact details, direct links to university information, and an event brief that distinguishes confirmed information from open decisions.

### 2. Make claims verifiable and show the people behind the program

[Stanford — Guidelines for Web Credibility](https://credibility.stanford.edu/guidelines/index.html) synthesizes research involving more than 4,500 people. It highlights accuracy, an identifiable organization, real people, accessible contact information, appropriate visual design, usability, restrained promotion, and avoiding errors.

Applied: retain the existing first-party founder names and portraits; make email contact easy to find; remove invented attendance figures and confirmation codes; present unknown event details honestly. Do not fabricate a campus room, company name, sponsor, testimonial, or prize amount to make a layout look finished.

### 3. Tone affects perceived trust

[NN/G — The Impact of Tone of Voice on Users’ Brand Perception](https://www.nngroup.com/articles/tone-voice-users/) examines how writing style affects perceptions of friendliness, trustworthiness, and desirability. Audience and context matter; enthusiasm alone does not create credibility.

Applied: warm, direct language for high school students and their families. Replace superlatives and repeated promises of free food or swag with descriptions of what students actually do. Keep youthful energy through concrete wording and type, rather than slang in every section.

### 4. Hierarchy should guide attention toward useful information

[NN/G — Visual Hierarchy in UX: Definition](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) describes how size, contrast, grouping, and spacing direct attention.

Applied: one clear headline, a primary action, and a secondary exploration link. Large headings introduce distinct sections; smaller labels and captions explain context. Thin dividers group information. Business announcements and the day’s sequence use readable lists instead of a repeated grid of decorative cards.

### 5. Coherence and spacing matter more than the number of effects

[NN/G — Good Visual Design, Explained](https://www.nngroup.com/articles/good-visual-design/) discusses visual principles through real interface examples, including typography, rhythm, and composition.

Applied: a warm off-white background, charcoal text, NC State red, limited secondary colors, and recurring spacing. Editorial serif accents complement a clear sans serif. Photography carries the visual interest. Avoid gradients, glass effects, animated counters, and ornamental icon collections.

### 6. Scarcity should not be manufactured

[NN/G — Deceptive Patterns in UX: How to Recognize and Avoid Them](https://www.nngroup.com/articles/deceptive-patterns/) discusses interface choices that manipulate expectations and decisions.

Applied: remove the fake claimed-spots counter and the false registration success state. Student and volunteer actions open the existing Google Forms. Business inquiries open an email to the organizers. The page explicitly distinguishes an expression of interest from a reserved event place.

### 7. Use the institution’s real identity

[NC State — Logos and Marks](https://brand.ncsu.edu/designing-for-nc-state/logos-and-marks/) identifies the university brick as its official mark and explicitly says not to recreate logos with AI tools. Its guidance describes the direct, unadorned character of the identity.

Applied: replace the redrawn athletic-style mark with the unchanged university-provided brick artwork. Preserve its aspect ratio, colors, clear space, and square edges. Use the NC State name for the confirmed campus context. Do not invent an official departmental seal or present a new custom logo as the university’s.

[NC State — Downloads](https://web.ncsu.edu/brand/downloads/) provides the source asset and additional usage guidance. The owner’s event description establishes the campus connection; the page does not claim that all outside businesses are university-endorsed.

### 8. Real event pages make participation concrete

[NC State Entrepreneurship — Entrepalooza](https://entrepreneurship.ncsu.edu/events-events/entrepalooza/) provides a useful local event reference: a clear event identity, descriptions of specific activities, and practical participation information. It is a separate event, and none of its vendors, dates, amenities, or offers have been copied into SolveSprint as facts.

Applied: explain the challenge briefing, team sprint, presentations, and awards. Show a single event listing with explicit logistics and status. Publish exact times only after they are confirmed.

### 9. Structure and keyboard access support usability

[W3C WAI — Page Structure Tutorial](https://www.w3.org/WAI/tutorials/page-structure/) explains semantic regions, headings, and meaningful page organization.

Applied: preserve the skip link and main landmark; use ordered lists for the day’s sequence, a definition list for event details, and native disclosure controls for FAQs. Support arrow, Home, and End keys in the audience tabs. The mobile menu closes with Escape, outside clicks, and focus leaving the menu. Focus indicators are visible and motion preferences are respected.

## Photographs and assets

- Official brick: https://web.ncsu.edu/brand/assets/logos/ncstate-brick-4x1-red.png — downloaded unchanged to `public/brand/nc-state-brick.png`.
- Homepage photograph: Lloyd Pugh, published by NC State Entrepreneurship in [The Albright Entrepreneurship Garage is a Space for Collaboration, Teamwork and More](https://entrepreneurship.ncsu.edu/news/2025/03/13/the-albright-entrepreneurship-garage-is-a-space-for-collaboration-teamwork-and-more/). Local WebP versions are resized and compressed for the page. The caption identifies the university community and photographer; it does not represent a past SolveSprint event.
- Coworking-space photograph: NC State Entrepreneurship, published on [the Garage page](https://entrepreneurship.ncsu.edu/spaces/garage/). The visible caption clarifies that the event room remains to be announced. The photograph is campus context, not a venue confirmation.
- Organizer portraits: existing first-party project assets. No identities, biographies, testimonials, or achievements have been invented.

## Ongoing content maintenance

Use `lib/site-config.ts` for shared event status and contact configuration. Confirm event details before changing “to be announced.” Replace the three business listing entries once real companies and briefs are agreed. Keep the interest action separate from formal registration until a real registration workflow is connected. An appealing page should make the program easier to understand, not make unconfirmed details appear settled.
