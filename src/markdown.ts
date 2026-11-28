const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (text: string): string => text.replace(/[&<>"']/g, (c) => ENTITIES[c]);

/** Inline Markdown subset used in content: `code` and **bold**. Output is HTML-safe. */
export const inlineMarkdown = (text: string): string =>
  escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');

/** Strips inline Markdown markers, for search indexing and snippets. */
export const plainText = (text: string): string => text.replace(/\*\*|`/g, '');

/** First sentence, ignoring abbreviations like "e.g." that aren't followed by a capital letter. */
export function firstSentence(text: string): string {
  const match = text.match(/^[\s\S]*?[.!?](?=\s+[A-Z"“]|$)/);
  return match ? match[0] : text;
}
