# SolveSprint typography revision

October 16, 2026. Changes apply to the local design preview.

The painted Raleigh skyline, garden, illustrations, palette, and original NC State logo are retained. The revision changes the type, hierarchy, and writing around them.

| Feedback | Change |
| --- | --- |
| Floating uppercase kicker above the name | Removed it and the decorative period after SolveSprint. |
| Heavy geometric headline and tiny secondary type | Bree Serif headings and Source Sans 3 body text replace the previous pairing. Ordinary interface text uses sentence case and natural spacing. |
| Generic three-verb tagline | Replaced with “High school teams work on problems from three local businesses.” |
| Isolated host and symmetric placeholder grid | Combined host, location, pending-details explanation, and interest action in one left-aligned cream invitation. |
| Small print over a complex painting | The form note is now 14 px on a solid cream background, including at the narrow phone breakpoint. |
| Unicode arrows in button labels | Replaced with consistently sized inline SVG external-link icons. The internal exploration link uses an SVG chevron. |
| Repeated uppercase micro-labels elsewhere | Removed the section kickers and simplified the activity headings and business announcement copy. |

The initial card used text color `#642C24` and background `#FFF8EC`, a calculated contrast ratio of **10.32:1**. [W3C’s contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) gives 4.5:1 as the minimum for ordinary text. This measurement describes the invitation note’s specified color pair, not a claim of whole-site WCAG conformance.

Typography sources: [Bree Serif](https://fonts.google.com/specimen/Bree+Serif) and [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3), served from local assets in `public/design-concept/assets/`. The existing poster keeps its distinct printed display lettering.

CSS and HTML were formatted for readability; unused hero-layout rules were removed. CSS parsing, JavaScript syntax, internal link targets, single host label/logo, and removal of Unicode arrows were checked. Desktop and 390/320 px phone layouts were inspected. The FAQ and mobile menu remain functional. No external forms were submitted. Nothing was published.

## Follow-up: remove the white card

The boxed invitation was removed after visual feedback. The host and Raleigh location are grouped in a byline, followed by the pending-details sentence, a compact button, and the 14 px note. A feathered peach wash supports the text without a visible border, white panel, or card shadow. The earlier 10.32:1 calculation applies to the superseded solid card, not the painted background. Desktop, 390 px, and 320 px layouts were inspected without horizontal overflow.
