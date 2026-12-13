import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
test('forced-colors focus ring present', () => assert.match(html, /forced-colors:active\)\{:focus-visible/));
test('reduced-motion disables smooth scroll', () => assert.match(html, /prefers-reduced-motion:reduce\)\{html\{scroll-behavior:auto/));
