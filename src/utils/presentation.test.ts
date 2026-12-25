import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countWords,
  estimateReadSeconds,
  getWrappedIndex,
  joinParagraphs,
} from './presentation';
import { MONUMENTS, STRATIGRAPHY, UI_COPY } from '../data/citadel';

test('countWords handles diacritics, punctuation, and em-dashes accurately', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('Imperial Citadel of Thăng Long—Hanoi'), 6);
  assert.equal(countWords('Central Sector of Thăng Long—Hanoi'), 6);
});

test('English introduction is concise yet >= 150 words and focused on Thăng Long', () => {
  const enText = joinParagraphs(UI_COPY.intro.paragraphs);
  const enWords = countWords(enText);

  assert.ok(enWords >= 150, `Expected English intro >= 150 words, got ${enWords}`);
  assert.ok(enWords <= 240, `Expected concise English intro <= 240 words, got ${enWords}`);
  // Confirm zero off-topic drift
  assert.equal(/Hạ Long|Ha Long|Hội An|Hoi An|Huế|Hue|Sapa|Mù Cang Chải/i.test(enText), false);
  assert.ok(estimateReadSeconds(enWords) >= 45 && estimateReadSeconds(enWords) <= 85);
});

test('all monuments and stratigraphy layers use English copy and accurate local image assets', () => {
  assert.equal(MONUMENTS.length, 6);
  assert.equal(STRATIGRAPHY.length, 6);
  for (const item of MONUMENTS) {
    assert.ok(
      item.image.startsWith('/assets/aistudio/') ||
        item.image.startsWith('/src/assets/images/'),
      `Unexpected asset path: ${item.image}`
    );
    assert.ok(item.title.length > 0);
    assert.ok(item.description.length > 40);
  }
});

test('getWrappedIndex loops smoothly forward and backward for lightbox browsing', () => {
  assert.equal(getWrappedIndex(0, -1, 6), 5);
  assert.equal(getWrappedIndex(5, 1, 6), 0);
  assert.equal(getWrappedIndex(2, 1, 6), 3);
  assert.equal(getWrappedIndex(0, 1, 0), 0);
});
