# Raleigh skyline and NC State sign

October 16, 2026. Local preview update; nothing published.

## Reference

The downtown architecture was researched using [Visit Raleigh's official photos and video toolkit](https://www.visitraleigh.com/meetings-and-conventions/convention-services/meeting-planners-digital-marketing-tool-kit/photos-and-video/), specifically its downtown Raleigh skyline photograph credited to **Bryan Regan / visitRaleigh.com**. The reference shows the pointed PNC Plaza crown, stepped central tower, blue-gray office buildings, and tree-covered foreground. The photograph informed a painted interpretation in the existing garden backdrop; this is not a photographic view or a geographic map of the event venue.

The site footer links the skyline reference and credits the source. The original garden version is retained.

## Artwork and implementation

The working edit used the **built-in imagegen tool**. The original peach garden was the edit target; the Visit Raleigh photograph was a supporting architectural reference. The generated city painting is retained locally:

- [PNG artwork](/Users/avighnakhare/Downloads/solve_sprint-main/public/design-concept/assets/raleigh-garden-v1.png)
- [WebP used by the preview](/Users/avighnakhare/Downloads/solve_sprint-main/public/design-concept/assets/raleigh-garden-v1.webp)

The NC State sign is built in HTML/CSS with the [unchanged official Wolfpack SVG](/Users/avighnakhare/Downloads/solve_sprint-main/public/design-concept/assets/nc-state-wolfpack.svg). The logo is not generated or redrawn. Its aspect ratio and colors are preserved. It appears once, on the sign; “Hosted by NC State” remains once in the event introduction.

The scenic area has more room beneath the event controls so the skyline is visible without sitting behind the text or button. At phone sizes the sign remains beside the foreground path. The event text, confirmed details, forms, and main page sections are retained.

## Final working image prompt

> Use case: precise-object-edit / illustration-story. Image 1 is the edit target, the existing peach-sky gouache garden website background. Image 2 is a reference only for downtown Raleigh's skyline architecture and building silhouettes, not for its photographic style, road, sky, lighting, or greenery. Edit ONLY the small distant generic buildings along the central horizon of Image 1, replacing them with a recognizable painted downtown Raleigh skyline informed by Image 2: the angular pyramid-spired PNC Plaza tower to the left, the brown stepped-crown Truist tower near the center, blue-gray glass office towers and low brick buildings around them. Preserve the existing painting's overall composition, dimensions, peach and apricot sunrise sky, sun, painterly cloud strokes, sage and olive trees framing both sides, flowers, rolling lawns, winding terracotta path, paper texture, and cream bottom fade. Keep the skyline distant but recognizable and modest in scale, entirely within the narrow horizon band roughly 68–80% down the image, with trees partially screening the building bases. Keep the upper 65% of the image open and unchanged for readable website text. Paint the new towers in the same tactile gouache and colored-pencil medium, warm muted blue-gray, red brick, cream, and peach sunrise highlights; do not paste in photographic buildings. Do not add logos, lettering, labels, signs, people, extra landmarks, watermarks, UI, or borders. Do not add an NC State logo: the official vector logo will be placed separately on a sign in the website. Preserve everything outside the distant-building band.

## Checks

The desktop and phone previews were visually inspected. The skyline clears the main action, the official SVG loads, and no horizontal overflow was observed. Syntax, CSS parsing, anchor targets, and the single university logo/host label were checked. No external form was submitted.

