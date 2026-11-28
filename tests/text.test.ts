import { describe, expect, it } from 'vitest';
import { highlight } from '../src/highlight';
import { escapeHtml, firstSentence, inlineMarkdown } from '../src/markdown';
import { buildSearchIndex, searchTopics } from '../src/search';
import { buildTree } from '../src/tree';

describe('markdown helpers', () => {
  it('escapes before applying inline markup', () => {
    expect(inlineMarkdown('Use `<div>` and **bold**')).toBe('Use <code>&lt;div&gt;</code> and <b>bold</b>');
    expect(escapeHtml(`"a" & 'b'`)).toBe('&quot;a&quot; &amp; &#39;b&#39;');
  });

  it('takes the first sentence without splitting on abbreviations', () => {
    expect(firstSentence('An SLI measures experience (e.g. % of requests). The SLO sets a target.')).toBe(
      'An SLI measures experience (e.g. % of requests).',
    );
  });
});

describe('highlight', () => {
  it('wraps tokens and escapes everything', () => {
    const html = highlight('let x = "<b>" // note', 'swift');
    expect(html).toContain('<span class="tk-k">let</span>');
    expect(html).toContain('<span class="tk-s">&quot;&lt;b&gt;&quot;</span>');
    expect(html).toContain('<span class="tk-c">// note</span>');
    expect(html).not.toContain('<b>');
  });

  it('treats # as a comment only in hash-comment languages', () => {
    expect(highlight('# hi', 'python')).toContain('tk-c');
    expect(highlight('#Preview', 'swift')).not.toContain('tk-c');
  });
});

describe('searchTopics', () => {
  const tree = buildTree([
    { id: 'overview', pa: null, d: 0, t: 'Root', s: 'root' },
    { id: 'mobile', pa: 'overview', d: 1, t: 'Mobile', s: 'apps' },
    { id: 'arc', pa: 'mobile', d: 2, t: 'Memory Management (ARC)', s: 'Reference counting.', k: ['Retain cycles leak'] },
    { id: 'cycles', pa: 'arc', d: 3, t: 'Retain Cycles in Closures', s: 'Closures capture strongly.' },
  ]);
  const index = buildSearchIndex(tree);

  it('ranks title matches above body matches', () => {
    expect(searchTopics(index, 'retain cycles').map((h) => h.node.id)).toEqual(['cycles', 'arc']);
  });

  it('requires every term and ignores very short queries', () => {
    expect(searchTopics(index, 'arc closures')).toEqual([]);
    expect(searchTopics(index, 'a')).toEqual([]);
  });
});
