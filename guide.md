# Maintaining the GENESIS website

GENESIS is the student research wing at HBT Medical College, Mumbai. The site helps students discover the club, choose an activity and find or revisit events. Keep its printed campus-poster identity and use confirmed club information.

## Where to make a change

| Change | Source | Also check |
| --- | --- | --- |
| Navigation, footer, contacts, page metadata | Shared constants and `layout()` in `src/build.mjs` | Every page, homepage anchors and activity email subjects |
| Homepage and club history | `home` in `src/build.mjs` | Founding paper link, desktop and portrait hero art |
| Initiatives and their contact actions | `initiatives` in `src/build.mjs` | Homepage posters, Activities index and programme sheets |
| Event facts and links | `src/events.mjs` | Homepage feature, archive grouping and individual page |
| Archive or event layout | `archive`, `eventCard()`, `cover()`, `detail()` in `src/build.mjs` | The homepage also uses the shared card and cover |
| Art, layout and typography | `src/assets/` and `src/assets/site.css` | Responsive rules and any later overrides in the same stylesheet |
| Gallery zoom and keyboard behaviour | Dialog in `layout()` and `src/assets/viewer.js` | Plain image link, modal, close and focus return |
| Build, checks and hosting | `package.json`, `src/site.test.mjs`, `.openai/hosting.json` | Generated `dist/` served at the domain root |

The site consists of static HTML, CSS and a small gallery script. Node 20 or later can build it without installing packages. Work in source files. The build deletes and recreates `dist/`, copies the assets and emits an `index.html` for every route. Root-relative links assume the site is served at `/`.

## Shared design and content

Use Archivo Black for display headings, Instrument Serif italic for emphasis, DM Sans for body copy and DM Mono for small labels. Fonts load from Google Fonts. Keep fallback fonts legible and allow headings to wrap. Reuse the paper and ink colours, outlines, print textures and offset shadows in the stylesheet. Place meaningful text and actions in HTML. Keep the skip link, visible focus, viewport metadata, reduced-motion rules and a single descriptive page heading.

An initiative record contains its stable ID, title, description, action label and preparation advice, in that order. Its ID supplies both the Activities anchor and the filename `src/assets/<id>.webp`. Edit the record once and inspect both displays. Keep the club email and Instagram handle in the shared constants. Confirm contact changes with the club. The README records the sources of the club marks and photographs.

## Event editorial workflow

Start with the event announcement, brochure or organiser’s recap. Identify who the event is for, what a student can do there, the confirmed dates and venue, and the next action. For a past event, use past tense and describe what students did.

## Add the event once

Edit the exported array in `src/events.mjs`. The builder in `src/build.mjs` creates the detail page, archive listing and homepage feature from that record. It recreates `dist/` on every build.

Use this template in the array. Replace every example value before publishing.

```js
{
  slug: 'example-event-2027',
  title: 'Event name from the announcement',
  date: '2027-03-12',
  venue: 'Confirmed room and campus',
  category: 'Workshop',
  summary: 'One sentence explaining what students will do.',
  details: [
    'Describe the format, audience and what participants should bring.',
    'Include confirmed timings or participation details when available.',
  ],
  coverText: 'Short poster title',
}
```

Choose a unique lowercase, hyphenated slug and keep it stable after publication. It becomes `/events/<slug>/`. Use ISO dates. Add `endDate` for a multi-day event, including its final day. The build uses the current date in Mumbai to group events and show registration. The homepage features up to two entries, giving upcoming and ongoing events priority. Rebuild after a date boundary to refresh their status.

## Give each event its own poster

Use the homepage campus collage and the Activities programme as visual references. Keep the GENESIS navigation, warm paper, ink outlines, bold headings and one event-specific colour. Choose an image of the actual activity or an original illustration showing what students will do. Leave titles, dates and actions in HTML so they remain legible on phones.

- **Photographic treatment.** Follow `research-shark-tank-2`. Put an optimised image in `src/assets/`. Set `image` to its filename, `imageAlt` to a description and `imageCaption` to context and credit. The shared card crops the photo. The detail page frames it against teal paper with its caption. Choose a photo that works in both treatments.
- **Typographic treatment.** Follow `qriosity-2025`. Omit `image` and use `coverText` for a short, readable poster mark. The detail template prints the mark on a plum sunburst against gold paper. Both detail treatments place the date, venue and status directly below the cover.
- **Gallery.** Add `gallery: [{ file: 'event-photo.webp', alt: 'Description of the scene' }]` for additional photos. The existing gallery opens them in a keyboard-accessible viewer.
- **Links.** Use an organiser-provided `registration` URL for a current event, `brochure` for the programme, or `source` and `sourceLabel` for a recap. Omit unavailable fields. Credit illustrations as illustrations.

Upcoming and ongoing entries sort by ascending start date. Past entries sort newest first. The final day counts as ongoing. Check that dates exist on the calendar and that the end date is on or after the start. Registration appears only while the event is current or upcoming. An empty group has its own message. The archive masthead photograph and caption are editorial selections in `archive` and do not rotate when a new event is added.

Write event fields as plain text. Preserve the template’s HTML escaping and use organiser-verified web links. Use local asset filenames with matching letter case. Stable slugs matter because students can bookmark or share detail URLs.

## Image handoff

Store optimised WebP exports in `src/assets/`. Give meaningful images descriptive alt text. Decorative illustrations beside equivalent text can use empty alt text. Keep the subject clear in the thumbnail crop and include the photographer or source in the caption when known. The Shark Tank photographs come from Dr. Smitesh Padte’s recap linked in the event record.

Keep `genesis-instagram.webp` as the original profile artwork. The header, footer and favicon use its transparent derivative, `genesis-brand.webp`. Preserve its blue and gold lettering. The homepage uses the legacy `genesis-wordmark.webp` as a separate tilted pop-out over the lower-right corner of the club photograph. Preserve its opaque backing, border and shadow.

The homepage uses `campus-collage.webp` and switches to `campus-mobile.webp` at 600 px and below. Keep the centre clear for the live heading. The Activities masthead uses `activity-desk.webp`; its left side carries the text. The initiative sheet supplies `journal.webp`, `tracker.webp`, `matchmaker.webp` and `alumni.webp` in reading order. When replacing art, check each separate crop. For new generated assets, record filenames, exact prompt, tool, reported model if available, and any crops or compositing here.

## Artwork prompts and model

The original generation calls used OpenAI ImageGen. The calls expose no image-model identifier, so the exact model version is unknown. The Events masthead uses the existing Research Shark Tank photograph credited in the event record. Its paper frame and stippled background are CSS.

### Homepage campus collage

> Panoramic landscape original Indian college festival PRINT COLLAGE, horizontal 3:2 composition. Bring Mumbai medical student research to life in a spectacular handmade screenprint poster border. Sunburst butter yellow and rich marigold golden paper central field, very subtle stippled texture, central 60% completely open for website headline, NO letters. At very left large cutout of a student's hand holding a pen on sheets, intricate blue ink woodcut local commuter train and palm silhouettes, flamboyant teal torn paper. Very right two Indian medical students in white coats discussing a research notebook, vintage finely engraved indigo ink on cream cutout, ruby vermilion paper and halftone dots. Bottom edge tangled notebook scraps, torn graph paper, ink blue sea and campus skyline. Top corner red checkerboard and old bookbinding details. Original high-detail vibrant physical collage, sophisticated maximalist archival print ephemera, bold strong composition, NO text numerals logos or typography.

### Mobile campus collage

> Portrait tall 2:3 illustration for an Indian medical college student research club festival poster. NO typography, no text or symbols. A sophisticated handmade Mumbai collage printed on marigold yellow paper with warm ochre rays at very top. IMPORTANT: large uninterrupted empty golden paper area throughout center from 14% to 64% height for a headline and buttons to be added later. In bottom third, finely detailed navy engraved cutout of two smiling Indian medical students in white coats conversing over a shared open research notebook on bottom right, blue illustrated Mumbai local commuter train and palms on bottom left, at edges elegant torn teal scraps, red checks, vermilion flowers at corners and tiny notebook doodles. Deep navy woodcut ink and cream highlights on aged print. Bold, joyful, richly textured college zine art. All people below lower third; center is richly textured but otherwise empty. Completely original, no lettering.

### Four initiative posters, cropped from one sheet

> A uniformly divided 2x2 contact sheet of FOUR visually distinct landscape vintage Indian screenprinted student club poster illustrations. No gutters or border. No text, letters or logos. Upper left: two hands annotating a large spread-open medical journal, rich red and cream with black engraving. Upper right: research notebook on clipboard with pencil and pinned index cards, royal blue and golden yellow woodcut. Lower left: two Indian medical students sharing notes across a desk, lush emerald teal and cream halftone. Lower right: young Indian graduate with glasses talking to a younger medical student, coral orange and plum engraving. Each panel is a separate complete richly detailed collage, visible tactile grain, dynamic diagonal torn-paper layers, 3:2 overall canvas, identical quadrants. Bold editorial art suitable for an Indian student research festival.

### Activities masthead

> Wide horizontal handmade Indian college festival woodcut poster illustration for a student medical research activities noticeboard. Panoramic composition with richly layered dark peacock teal and mallard green printed paper in the center-left, intentionally clear dark field across left two thirds for overlaid cream heading. Right third large richly engraved cutouts of Indian college students gathered around table, one hand pinning an abstract graph to a noticeboard, one open book, a research notebook on yellow ruled paper, a rust red lamp, surrounded by marigold flower chain and delicate old Indian newspaper border scraps. Deep midnight-blue woodcut ink, cream highlights, turmeric, pale aqua, brick red. Vintage printed ephemera, conceptual original artwork, visually sophisticated collegiate zine. NO text, NO letters, NO numbers. 3:2 landscape.

## Check the result

Run from the repository root with Node 20 or later.

```sh
npm test
python3 -m http.server 8000 --directory dist
```

Open the homepage, `/events/` and the new detail URL. Check the archive group, date range, venue, cover crop and primary action. At phone width, verify that long titles wrap and the button stays visible. Open external links and check their destinations. For a gallery, open a photo with Enter and close with Escape.

Publish the tested output through the existing Sites project identified in `.openai/hosting.json`. Keep its current audience unless the club requests a change. Verify the deployment result before sharing the URL.


## Responsive release check

1. Serve the fresh build and visit `/`, `/activities/`, `/events/` and every affected detail URL directly. Test 320 px and 390 px portrait, a landscape phone, a tablet and a desktop. When changing the hero, compare widths on either side of 600 px.
2. Scroll from header to footer. Check that navigation, headings, dates, photos and contact actions fit. The document should have no horizontal scroll. Inspect faces and subjects visually because a valid image can still have a poor crop.
3. In the browser console, run `document.documentElement.scrollWidth <= document.documentElement.clientWidth`. After scrolling through lazy images, run `[...document.images].filter(img => !img.complete || !img.naturalWidth)`. Expect `true` and an empty array. On the homepage inspect `document.querySelector('.festival-art').currentSrc` to confirm the selected artwork.
4. Try the Activities section links and the archive links. Verify that event cards open the right details. On a gallery page open a photo, move zoom from 1× to 3×, pan, close and check that focus returns to the thumbnail. With JavaScript disabled the thumbnail link should still open the image.
5. Check the deployment on a physical phone when available, especially after gesture, font or gallery changes. Record the browser, widths, routes and any untested devices in the handoff.

## Tests, publication and recovery

`npm test` rebuilds first. Its two current checks cover generated root-relative HTML links and assets, section IDs within those links, event archive links and machine-readable event start dates. Check same-page fragment links, responsive picture sources, CSS backgrounds, external destinations, visual crops and keyboard interaction in a browser.

For a site release, open the existing Sites project from the manifest and compare its source with the local working tree. Carry forward intended edits only. Run the checks against the source being packaged, push that exact revision through the Sites source workflow, and publish its matching archive with the existing audience. Confirm successful deployment and open the changed production routes. A guide-only edit needs no rebuilt public page. Keep source edits and the maintainer guide together in the repository used for the next release.

If an edit disappears after building, check whether it was made under `dist/`. If a link or image fails only after deployment, compare its root-relative URL and letter case with the packaged file. For stale status or registration, check the Mumbai date used at build time and rebuild. If production regresses, identify the last working revision, restore the affected source change, test and publish the corrected revision. Record the revision and verification result for the next maintainer.
