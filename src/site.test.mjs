import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { events } from './events.mjs';

const output = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, output), 'utf8');

test('generated pages link to existing routes, section IDs, and assets', async () => {
  const routes = ['index.html', 'activities/index.html', 'events/index.html', ...events.map(({ slug }) => `events/${slug}/index.html`)];
  for (const route of routes) {
    const html = await read(route);
    for (const [, target] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const [pathname, section] = target.slice(1).split('#');
      const file = !pathname || pathname.endsWith('/') ? `${pathname}index.html` : pathname;
      await access(new URL(file, output));
      if (section) assert.ok((await read(file)).includes(`id="${section}"`), target);
    }
  }
});

test('event archive links to every event and each detail displays its date', async () => {
  const archive = await read('events/index.html');
  for (const { slug, date, registrationDeadline } of events) {
    assert.ok(archive.includes(`href="/events/${slug}/"`), slug);
    assert.ok((await read(`events/${slug}/index.html`)).includes(`datetime="${date ?? registrationDeadline}"`), slug);
  }
});
