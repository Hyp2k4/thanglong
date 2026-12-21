import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countWords,
  estimateReadSeconds,
  getWrappedIndex,
  joinParagraphs,
} from './presentation';
import { MONUMENTS, STRATIGRAPHY, UI_COPY } from '../data/citadel';

test('countWords handles Vietnamese diacritics, punctuation, and em-dashes accurately', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('Hoàng thành Thăng Long—Hà Nội'), 6);
  assert.equal(countWords('Central Sector of Thăng Long—Hanoi'), 6);
});

test('both Vietnamese and English introductions are concise yet >= 150 words and focused on Thăng Long', () => {
  const viText = joinParagraphs(UI_COPY.intro.paragraphs.vi);
  const enText = joinParagraphs(UI_COPY.intro.paragraphs.en);
  const viWords = countWords(viText);
  const enWords = countWords(enText);

  assert.ok(viWords >= 150, `Expected Vietnamese intro >= 150 words, got ${viWords}`);
  assert.ok(enWords >= 150, `Expected English intro >= 150 words, got ${enWords}`);
  assert.ok(enWords <= 240, `Expected concise English intro <= 240 words, got ${enWords}`);
  // Confirm zero off-topic drift
  assert.equal(/Hạ Long|Ha Long|Hội An|Hoi An|Huế|Hue|Sapa|Mù Cang Chải/i.test(enText), false);
  assert.equal(/Hạ Long|Hội An|Huế|Sapa|Mù Cang Chải/i.test(viText), false);
  assert.ok(estimateReadSeconds(enWords) >= 45 && estimateReadSeconds(enWords) <= 85);
});

test('all monuments and stratigraphy layers use bilingual copy and accurate local image assets', () => {
  assert.equal(MONUMENTS.length, 6);
  assert.equal(STRATIGRAPHY.length, 6);
  for (const item of MONUMENTS) {
    assert.ok(
      item.image.startsWith('/assets/aistudio/') ||
        item.image.startsWith('/src/assets/images/'),
      `Unexpected asset path: ${item.image}`
    );
    assert.ok(item.title.vi.length > 0 && item.title.en.length > 0);
    assert.ok(item.description.vi.length > 40 && item.description.en.length > 40);
  }
});

test('getWrappedIndex loops smoothly forward and backward for lightbox browsing', () => {
  assert.equal(getWrappedIndex(0, -1, 6), 5);
  assert.equal(getWrappedIndex(5, 1, 6), 0);
  assert.equal(getWrappedIndex(2, 1, 6), 3);
  assert.equal(getWrappedIndex(0, 1, 0), 0);
});
