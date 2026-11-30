# Creating a GENESIS event page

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

- **Photographic treatment.** Follow `research-shark-tank-2`. Put an optimised image in `src/assets/`. Set `image` to its filename, `imageAlt` to a description and `imageCaption` to context and credit. The same image appears on the card, banner and detail page. Choose a composition that tolerates a wide crop.
- **Typographic treatment.** Follow `qriosity-2025`. Omit `image` and use `coverText` for a short, readable poster mark. The template supplies a printed cover.
- **Gallery.** Add `gallery: [{ file: 'event-photo.webp', alt: 'Description of the scene' }]` for additional photos. The existing gallery opens them in a keyboard-accessible viewer.
- **Links.** Use an organiser-provided `registration` URL for a current event, `brochure` for the programme, or `source` and `sourceLabel` for a recap. Omit unavailable fields. Credit illustrations as illustrations.

## Check the result

Run from the repository root with Node 20 or later.

```sh
npm test
python3 -m http.server 8000 --directory dist
```

Open the homepage, `/events/` and the new detail URL. Check the archive group, date range, venue, cover crop and primary action. At phone width, verify that long titles wrap and the button stays visible. Open external links and check their destinations. For a gallery, open a photo with Enter and close with Escape.

Publish the tested output through the existing Sites project identified in `.openai/hosting.json`. Keep its current audience unless the club requests a change. Verify the deployment result before sharing the URL.
