# SolveSprint — peach event design

Research and visual review: October 16, 2026. This is a local design preview for approval, not a published event listing.

## What the research actually says

There is no reliable visual test for whether a site was made with AI, and a color or font does not establish whether an event is legitimate. The useful question is whether the design feels generic and whether the information is specific, consistent, and verifiable.

### AI design defaults

[NN/g: Good from Afar, But Far from Good — AI Prototyping in Real Design Contexts](https://www.nngroup.com/articles/ai-prototyping/) reports that generated prototypes frequently fall back on generic type, neutral cards, bright accents, and familiar component-library patterns. A screen can function and still miss the context and hierarchy of the actual task. The implication for this design is to choose an event-specific composition and artwork, rather than recolor the same landing-page sections.

[NN/g: Handmade Designs — The New Trust Signal](https://www.nngroup.com/articles/handmade-designs/) describes a preference for signs of human care amid visual sameness and digital fatigue. Deliberate irregularity, characterful artwork, and recognizable people can add warmth. Inaccurate information does not become trustworthy because it looks handmade. The preview uses one consistent illustration and real organizers, without treating scattered stickers or imperfect outlines as proof of authenticity.

### Credibility

[Stanford: Guidelines for Web Credibility](https://credibility.stanford.edu/guidelines/index.html) emphasizes verifiable accuracy, real organizations and people, easy contact, an appropriate visual presentation, usability, restraint, and avoiding errors. Applied here: real founder names and photos, accessible organizer email, original university artwork, honest unknowns, and an interest form whose purpose is clear. No countdown, attendance count, business endorsement, prize value, or ticket confirmation has been invented.

## Event products reviewed

These observations describe the products inspected, not a claim that copying an app makes an event trustworthy.

| Product and source | Pattern observed | Decision for SolveSprint |
| --- | --- | --- |
| [Partiful Explore](https://partiful.com/explore) | Expressive event posters sit within a consistent browsing interface. The event name, host, date, and place do the practical work. | Put the playful identity in event artwork; keep navigation and actions familiar. |
| [Partiful: Creating your first event](https://help.partiful.com/en-us/articles/15525299-creating-your-first-partiful-event) | Its authoring guide asks for an event name, cover, time, location, and description. A personal cover establishes the event’s tone. | Build around those basic event facts and a clear participation action. |
| [Luma Discover](https://luma.com/discover) and [Raleigh listings](https://luma.com/raleigh?k=p) | Cover thumbnails, actual event titles, organizers, times, and locations make listings scannable. | Give facts their own hierarchy. Do not replace logistics with slogans. |
| [Luma: a real Raleigh event detail page](https://luma.com/16wnm5yp) | A cover and identifiable host form one column; the title, date, place, registration, and description form the other. | Use an ordinary two-column invitation layout on desktop and a single reading column on phones. No slideshow-style sequence of full-screen sections. |
| [Luma: Event cover images](https://help.luma.com/p/event-cover-images) | Its guidance stresses a high-quality square cover for discoverability. | Create a dedicated near-square cover with a coherent desk illustration, designed to stay legible at phone sizes. |
| [Meetup](https://www.meetup.com/) | Listings emphasize recognizable event subjects, locations, groups, and practical participation information. | Use specific event copy and a clear organizer relationship instead of broad “innovation” promises. |

The Partiful listing page and Luma detail page were also inspected visually in the browser, not only through search snippets.

## The resulting visual direction

- Peach `#FFE6D6` is the page background. Warm cream `#FFF8EC` is reserved for the invitation and quieter surfaces.
- Red `#B93B2C` provides the borders, event identity, and main action. Dark warm brown `#6C2E25` keeps reading comfortable. Sage `#D9E4C9` and butter yellow `#F8D987` are supporting colors.
- Bricolage Grotesque gives the headings a rounded, compact personality. Instrument Sans handles practical information. Fonts are served locally.
- The cover illustration is native SVG: a shared worktable, hands, notebook, laptop, and loose paper. These are specific to working together on a challenge. The artwork is separate from the official university mark.
- The NC State Wolfpack logo appears once, with one “Hosted by NC State” label. No repeated university branding or generated university logo.
- The day’s three stages are a small keyboard-accessible tab control. FAQs use native disclosure elements. Student and volunteer interest actions open the existing Google Forms.
- Dates, times, building, room, businesses, admission details, and prizes remain to be announced.

## Assets and identity

[NC State: Primary Spirit Marks](https://trademarks.ncsu.edu/trademark-licensing/our-trademarks/primary-spirit-marks/) documents the university’s spirit marks. The original Wolfpack SVG was obtained from the [official athletics website](https://gopack.com/) at `https://gopack.com/images/nextgen_2023/logo_main.svg`. It is used unchanged in the preview. The preview does not claim an additional branding approval.

Campus photograph: Lloyd Pugh, published by [NC State Entrepreneurship](https://entrepreneurship.ncsu.edu/news/2025/03/13/the-albright-entrepreneurship-garage-is-a-space-for-collaboration-teamwork-and-more/). The caption describes the actual campus context; it does not present the photograph as a previous SolveSprint event.

Organizer portraits are existing first-party project assets. Bricolage Grotesque was obtained through Google Fonts; Instrument Sans was already retained locally in the design assets.

## Scope

Only `public/design-concept/` and these preview notes/images are being revised. The main application and hosting are outside this approval preview. Review the page at `http://127.0.0.1:3000/design-concept/index.html`.

## Verification

The preview was inspected in the browser at desktop, 390 px, and 320 px widths. There was no horizontal overflow. Official logo, organizer portraits, and campus photo loaded. The day tabs switch panels and support arrow/Home/End keys; FAQs expand; the mobile menu opens and closes with Escape and restores focus. Internal section targets and unique IDs were checked. The university logo and host label each appear once. JavaScript syntax and CSS parsing passed. External forms were checked as destinations without submitting a response.
