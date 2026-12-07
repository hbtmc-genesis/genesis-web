import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { events } from './events.mjs';

const output = new URL('../dist/', import.meta.url);
const paper = 'https://pubmed.ncbi.nlm.nih.gov/38765547/';
const instagram = 'https://www.instagram.com/genesis_hbtmc/';
const email = 'genesis.hbtmc@gmail.com';
const description = 'GENESIS is the student-run medical research club at HBT Medical College and Dr. R. N. Cooper Municipal General Hospital, Mumbai.';
const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const arrow = '<span aria-hidden="true">↗</span>';
const right = '<span aria-hidden="true">→</span>';
const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
const isCurrent = (event) => event.current ?? ((event.endDate ?? event.date) >= day);
const listedDate = (event) => event.date ?? event.registrationDeadline;
const upcoming = events.filter(isCurrent).toSorted((a, b) => listedDate(a).localeCompare(listedDate(b)));
const past = events.filter((event) => !isCurrent(event)).toSorted((a, b) => listedDate(b).localeCompare(listedDate(a)));
const homeEvents = [...upcoming, ...past].slice(0, 2);
const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});
const displayDate = (event) => {
  const start = new Date(listedDate(event));
  return event.endDate
    ? dateFormatter.formatRange(start, new Date(event.endDate))
    : dateFormatter.format(start);
};
const dateLabel = (event) => `<time datetime="${listedDate(event)}">${displayDate(event)}</time>`;
const eventStatus = (event) => event.current ? 'Current event' : event.date > day ? 'Upcoming event' : isCurrent(event) ? 'Happening now' : 'Past event';
const brand = `<a class="brand" href="/" aria-label="GENESIS home">
  <span class="brand-logo"><img src="/assets/genesis-brand.webp" width="150" height="150" alt=""></span>
  <span class="brand-campus">HBT MEDICAL COLLEGE<span>MUMBAI</span></span>
</a>`;

function layout(title, summary, page, content) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#080d23">
  <!-- Built by Hrishikesh Patil -->
  <meta name="description" content="${escape(summary)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(summary)}">
  <title>${escape(title)}</title>
  <link rel="icon" href="/assets/genesis-brand.webp" type="image/webp">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="/assets/site.css" rel="stylesheet">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap nav-shell">
      ${brand}
      <nav aria-label="Main navigation">
        <a href="/#about">The Club</a>
        <a href="/activities/"${page === 'activities' ? ' aria-current="page"' : ''}>Activities</a>
        <a href="/events/"${page === 'events' ? ' aria-current="page"' : ''}>Events</a>
      </nav>
      <a class="nav-contact" href="/#contact">Get involved ${arrow}</a>
    </div>
  </header>
  <main id="main">${content}</main>
  <footer class="site-footer" id="contact">
    <div class="wrap footer-main">
      <div>
        <p class="eyebrow"><span class="signal"></span> GET INVOLVED</p>
        <h2>Start with <em>a question.</em></h2>
        <p>Want to come to Journal Club or have an idea for a project? Say hello and tell us what you’re curious about.</p>
        <div class="actions">
          <a class="button" href="mailto:${email}">Email GENESIS ${arrow}</a>
          <a class="button button-outline" href="${instagram}">Instagram ${arrow}</a>
        </div>
      </div>
      <div class="footer-campus">
        ${brand}
        <address>HBT Medical College &amp; Dr. R. N. Cooper Municipal General Hospital<br>Juhu, Mumbai 400056</address>
      </div>
    </div>
    <div class="wrap footer-base">
      <span>GENESIS · STUDENT RESEARCH CLUB</span>
      <a href="https://hbtmc.edu.in/">College website ${arrow}</a>
    </div>
  </footer>
  <dialog class="viewer" aria-labelledby="viewer-title">
    <div class="viewer-bar"><h2 id="viewer-title">Image viewer</h2><button type="button" data-close>Close ×</button></div>
    <div class="view-stage" tabindex="0" role="region" aria-label="Scrollable image"></div>
    <div class="viewer-bar"><label>Zoom <input type="range" min="1" max="3" step=".1" value="1"></label><output>1.0×</output></div>
  </dialog>
  <script type="module" src="/assets/viewer.js"></script>
</body>
</html>`;
}

const initiatives = [
  ['journal', 'Journal Club', 'Bring a paper you found interesting. Read it with other students and discuss what its evidence can actually tell us.', 'Suggest a paper', 'Send the article link and one question you would like to discuss. A result you found surprising makes a good starting point.'],
  ['tracker', 'Research Tracker', 'Working on a study? Share its question, current stage and next step so another batch can pick up where you leave off.', 'Ask about tracking a study', 'Include a working title, your team, what you have completed and the next decision you need to make.'],
  ['matchmaker', 'Research Matchmaker', 'Tell us what you want to investigate and where you’re stuck. The club helps connect students with peers and faculty guides.', 'Introduce your project', 'Write your research question in one sentence. Mention whether you are looking for a collaborator, help with a method, or a faculty guide.'],
  ['alumni', 'Alumni Mentorship', 'Talk to someone who has taken a student project from a first question to a presentation. Bring one question about your next step.', 'Ask for a mentor', 'Share your year of study, the topic you are exploring and one decision you would like an alumnus to help you think through.'],
];

function cover(event) {
  return event.image
    ? `<img src="/assets/${escape(event.image)}" alt="${escape(event.imageAlt ?? '')}" width="800" height="600" loading="lazy">`
    : `<div class="poster" aria-hidden="true"><span>${escape(event.coverText ?? '✳')}</span></div>`;
}

function eventCard(event) {
  return `
    <article class="event-card">
      <div class="event-image">${cover(event)}</div>
      <div class="event-content">
        <p class="eyebrow event-meta">${eventStatus(event)} <span>·</span> ${event.date ? '' : 'Apply by '}${dateLabel(event)}</p>
        <h3><a href="/events/${event.slug}/">${escape(event.title)}</a></h3>
        <p>${escape(event.summary)}</p>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </div>
    </article>`;
}

const home = layout('GENESIS | HBTMC Student Research Club', description, 'home', `
  <section class="festival-hero" aria-labelledby="hero-title">
    <picture class="festival-picture">
      <source media="(max-width: 600px)" srcset="/assets/campus-mobile.webp">
      <img class="festival-art" src="/assets/campus-collage.webp" alt="" width="1536" height="1024" fetchpriority="high">
    </picture>
    <div class="masthead">
      <p class="masthead-kicker">HBT MEDICAL COLLEGE · MUMBAI</p>
      <h1 id="hero-title">GENESIS</h1>
      <p class="masthead-sub">The student research club</p>
      <div class="actions">
        <a class="button" href="#initiatives">Find your starting point ↓</a>
        <a class="button button-outline" href="/events/">Explore events ${arrow}</a>
      </div>
    </div>
  </section>

  <div class="campus-strip">
    <div class="wrap campus-inner">
      <span>HBT MEDICAL COLLEGE &amp; DR. R. N. COOPER HOSPITAL</span>
      <span>JUHU, MUMBAI</span>
    </div>
  </div>

  <section class="wrap section events-section" aria-labelledby="events-title">
    <div class="section-heading">
      <h2 id="events-title">Campus <em>events.</em></h2>
      <a class="text-link" href="/events/">All events ${right}</a>
    </div>
    ${homeEvents.length ? `<div class="event-grid">${homeEvents.map(eventCard).join('')}</div>` : '<p>Event listings will appear here.</p>'}
  </section>

  <section class="about section" id="about">
    <div class="wrap about-grid">
      <div class="about-copy">
        <p class="eyebrow"><span class="signal"></span> THE CLUB</p>
        <h2>Figuring out<br>research <em>together.</em></h2>
        <p>We’re a student-run club at HBT Medical College and Dr. R. N. Cooper Municipal General Hospital. GENESIS started to make it easier for medical students to learn research skills and meet people who can guide their first project.</p>
        <p>Our name stands for Guidance, Education, Networking, and Empowerment-based Smart Initiative for Students. The original team published how they set up the club, from peer-led Journal Club to faculty and alumni mentorship.</p>
        <a class="text-link" href="${paper}">Read how GENESIS started ${arrow}</a>
      </div>
      <div class="about-visual">
        <figure class="club-photo">
          <img src="/assets/shark-tank-group.webp" alt="Attendees stand together after the 2024 Research Shark Tank event." width="800" height="600" loading="lazy">
          <figcaption>Research Shark Tank 2.0 · April 2024</figcaption>
        </figure>
        <img class="about-logo" src="/assets/genesis-wordmark.webp" width="1200" height="600" alt="GENESIS wordmark from the club’s previous site" loading="lazy">
      </div>
    </div>
  </section>

  <section class="activity-wall" id="initiatives">
    <div class="wrap section">
      <div class="section-heading"><h2>Inside the <em>club.</em></h2><a class="text-link" href="/activities/">Explore activities ${right}</a></div>
      <div class="activity-posters">
        ${initiatives.map(([image, title, copy, action]) => `<article class="activity-poster">
          <img src="/assets/${image}.webp" width="768" height="512" loading="lazy" alt="">
          <div><h3>${title}</h3><p>${copy}</p>
          <a class="text-link" href="mailto:${email}?subject=${encodeURIComponent(title + ' — ' + action)}">${action} ${arrow}</a></div>
        </article>`).join('')}
      </div>
    </div>
  </section>`);

const activities = layout('Activities | GENESIS', 'Explore Journal Club, student research projects and alumni mentorship at HBTMC.', 'activities', `
  <section class="workshop-cover">
    <img src="/assets/activity-desk.webp" alt="" width="1536" height="1024" fetchpriority="high">
    <div class="wrap">
      <p class="workshop-stamp">GENESIS · HBTMC MUMBAI</p>
      <h1>Club <em>activities.</em></h1>
      <p>Bring a paper, find a collaborator, or get help taking your next research step.</p>
    </div>
  </section>
  <nav class="activity-index" aria-label="Jump to an activity">
    <div class="wrap">${initiatives.map(([id, title]) => `<a href="/activities/#${id}">${title} ↓</a>`).join('')}</div>
  </nav>
  <div class="wrap programme">
    ${initiatives.map(([id, title, copy, action, tip]) => `
      <article class="programme-sheet" id="${id}">
        <div class="sheet-art"><img src="/assets/${id}.webp" width="768" height="512" alt="" loading="lazy"></div>
        <div class="sheet-copy">
          <h2>${title}</h2>
          <p>${copy}</p>
          <aside><h3>What to bring</h3><p>${tip}</p></aside>
          <a class="button" href="mailto:${email}?subject=${encodeURIComponent(title + ' — ' + action)}">${action} ${arrow}</a>
        </div>
      </article>`).join('')}
  </div>`);

const archive = layout('Events | GENESIS', 'Upcoming events and past programmes from the GENESIS student research club.', 'events', `
  <header class="event-bill">
    <div class="wrap bill-layout">
      <div>
        <p class="workshop-stamp">GENESIS · HBT MEDICAL COLLEGE</p>
        <h1>Campus <em>events</em></h1>
        <p>Research pitches, paper presentations and student conferences at HBTMC.</p>
      </div>
      <figure class="bill-photo">
        <img src="/assets/shark-tank-stage.webp" alt="A student pitches a research idea on stage at HBTMC." width="800" height="600">
        <figcaption>Research Shark Tank 2.0 · April 2024</figcaption>
      </figure>
    </div>
  </header>
  <nav class="activity-index" aria-label="Event sections"><div class="wrap">
    <a href="#upcoming">Upcoming events</a><a href="#past">Past events</a>
  </div></nav>
  <section class="wrap archive-group" aria-labelledby="upcoming">
    <h2 id="upcoming">Upcoming events</h2>
    ${upcoming.length ? `<div class="event-grid">${upcoming.map(eventCard).join('')}</div>` : `<p>No events are scheduled here yet. <a href="${instagram}">Follow GENESIS for announcements ${arrow}</a></p>`}
  </section>
  <section class="wrap archive-group archive-last" aria-labelledby="past">
    <h2 id="past">Past events</h2>
    ${past.length ? `<div class="event-grid">${past.map(eventCard).join('')}</div>` : '<p>Past events will appear here.</p>'}
  </section>`);

function detail(event) {
  const registrationOpen = event.registration && isCurrent(event) && (!event.registrationDeadline || day <= event.registrationDeadline);
  return layout(`${event.title} | GENESIS`, event.summary, 'detail', `
    <article class="event-detail ${event.image ? 'photo-edition' : 'print-edition'}">
      <header class="edition-cover">
        <div class="wrap">
          <a class="edition-back" href="/events/">← All events</a>
          <div class="edition-layout">
            <div>
              <p class="workshop-stamp">${escape(event.category)}</p>
              <h1>${escape(event.title)}</h1>
              <p class="edition-summary">${escape(event.summary)}</p>
              ${event.registrationDeadline ? `<p>Application deadline · <time datetime="${event.registrationDeadline}">${dateFormatter.format(new Date(event.registrationDeadline))}</time></p>` : ''}
              ${registrationOpen ? `<a class="button" href="${escape(event.registration)}">${escape(event.registrationLabel ?? 'Register')} ${arrow}</a>` : ''}
            </div>
            <figure class="edition-art">
              ${cover(event)}
              ${event.imageCaption ? `<figcaption>${escape(event.imageCaption)}</figcaption>` : ''}
            </figure>
          </div>
        </div>
      </header>
      <div class="edition-strip">
        <dl class="wrap edition-facts">
          <div><dt>${escape(event.dateLabel ?? 'Date')}</dt><dd>${event.date ? dateLabel(event) : 'To be confirmed'}</dd></div>
          <div><dt>Venue</dt><dd>${escape(event.venue)}</dd></div>
          <div><dt>Status</dt><dd>${eventStatus(event)}</dd></div>
        </dl>
      </div>
      <div class="wrap edition-body">
        <section class="edition-story">
          <h2>About the <em>event</em></h2>
          <div class="detail-copy">
          ${event.details.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}
          <div class="detail-actions">
            ${event.source ? `<a class="text-link" href="${escape(event.source)}">${escape(event.sourceLabel ?? 'Event source')} ${arrow}</a>` : ''}
            ${event.brochure ? `<a class="text-link" href="${escape(event.brochure)}">Conference brochure ${arrow}</a>` : ''}
          </div>
        </div>
        </section>
        ${event.gallery?.length ? `<section class="event-gallery" aria-label="Event photos">
          <h2>From the <em>day</em></h2>
          <div>${event.gallery.map(({ file, alt }) => `<a href="/assets/${escape(file)}" data-view="${escape(event.title)}" data-alt="${escape(alt)}"><img src="/assets/${escape(file)}" alt="${escape(alt)}" width="800" height="600" loading="lazy"></a>`).join('')}</div>
        </section>` : ''}
      </div>
    </article>`);
}

async function writePage(path, html) {
  const directory = new URL(path, output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
}

await rm(output, { recursive: true, force: true });
await Promise.all([
  cp(new URL('./assets/', import.meta.url), new URL('assets/', output), { recursive: true }),
  writePage('./', home),
  writePage('activities/', activities),
  writePage('events/', archive),
  ...events.map((event) => writePage(`events/${event.slug}/`, detail(event))),
]);
