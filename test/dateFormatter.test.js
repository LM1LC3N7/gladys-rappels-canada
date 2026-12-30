// -----------------------------------------------------------------------------
// Date formatters are created once and reused: a new Intl.DateTimeFormat at
// every call keeps native memory, freed too late for a small container.
// -----------------------------------------------------------------------------

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, formatSourceDay, formatTime, localDay } from '../src/messages.js';

const START = Date.parse('2026-10-14T12:05:00.000Z');
const HOUR = 3_600_000;

/** How many formatters `run` creates over 200 calls, one hour apart. */
function created(run) {
  const Original = Intl.DateTimeFormat;
  let count = 0;
  Intl.DateTimeFormat = class extends Original {
    constructor(...args) {
      super(...args);
      count += 1;
    }
  };
  try {
    for (let i = 0; i < 200; i += 1) run(START + i * HOUR);
  } finally {
    Intl.DateTimeFormat = Original;
  }
  return count;
}

test('the day of a recall', () => {
  const count = created((at) => formatSourceDay(new Date(at).toISOString().slice(0, 10), 'fr'));
  assert.ok(count <= 1, `${count} formatters created`);
});

test('the reading date', () => {
  const count = created((at) => formatDate(at, 'fr'));
  assert.ok(count <= 1, `${count} formatters created`);
});

test('the reading time', () => {
  const count = created((at) => formatTime(at, 'fr'));
  assert.ok(count <= 1, `${count} formatters created`);
});

test('the local day', () => {
  const count = created((at) => localDay(at));
  assert.ok(count <= 1, `${count} formatters created`);
});

test('each language keeps its own text', () => {
  assert.match(formatSourceDay('2026-10-14', 'en'), /Oct/);
  assert.match(formatSourceDay('2026-10-14', 'fr'), /oct/);
});
