export function countWords(text: string): number {
  const cleaned = text
    .replace(/[—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(' ').filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

export function estimateReadSeconds(wordCount: number, wordsPerMinute = 185): number {
  if (wordCount <= 0) return 0;
  return Math.max(1, Math.round((wordCount / wordsPerMinute) * 60));
}

export function getWrappedIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

export function joinParagraphs(paragraphs: readonly string[]): string {
  return paragraphs.join('\n\n');
}
