# GENESIS

Website for the student research wing of HBT Medical College and Dr. R. N. Cooper Municipal General Hospital, Mumbai.

## Run locally

Use Node.js 20 or later. Run `npm run build` to generate the static site in `dist/`. Serve that directory at the root of a static host. For local preview:

```sh
python3 -m http.server 8000 --directory dist
```

Open `http://localhost:8000`. Run `npm test` to build and check the generated routes and assets.

## Add an event

Add an entry to `src/events.mjs` with a unique URL slug, date (`YYYY-MM-DD`), and event details. For a multi-day event, set `endDate`. Put any photos in `src/assets/` and provide alt text. An event can also include a registration or brochure link. Run the build and publish the updated `dist/` directory.

Each entry gets a page under `/events/<slug>/` and appears in the event archive. The homepage shows up to two events, with upcoming events first. Status reflects the build date in Mumbai. Rebuild after an event ends to refresh its status.

## Asset sources

- The navigation logo comes from the [GENESIS Instagram profile](https://www.instagram.com/genesis_hbtmc/).
- The larger wordmark and club email come from the previous GENESIS site export.
- Research Shark Tank photographs come from [Dr. Smitesh Padte’s event recap](https://www.linkedin.com/posts/dr-smiteshpadte_research-innovation-medicaleducation-activity-7191384208051691521-mNyO).
- The campus collage and four activity posters are original illustrations. The event gallery displays photographs from the corresponding event.

See [the event page guide](guide.md) for the record template, poster treatments and release checks.
