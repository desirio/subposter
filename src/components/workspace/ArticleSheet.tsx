'use client';

import { useMemo, useState } from 'react';
import type { SubstackPost } from '@/lib/types';
import { formatDate } from './ArticleList';

/** Turns the article's HTML into plain paragraphs (read as text, never inserted as HTML). */
function paragraphsOf(post: SubstackPost): string[] {
  if (typeof window === 'undefined' || !post.content) return post.contentSnippet ? [post.contentSnippet] : [];
  const doc = new DOMParser().parseFromString(post.content, 'text/html');
  const blocks = 'p, h2, h3, blockquote, li';
  // Only the innermost blocks, so a quote made of paragraphs isn't shown twice; skip image captions.
  const paras = Array.from(doc.querySelectorAll(blocks))
    .filter((el) => !el.querySelector(blocks) && !el.closest('figcaption, figure'))
    .map((el) => el.textContent?.replace(/\s+/g, ' ').trim() ?? '')
    .filter((t) => t.length > 1);
  if (paras.length) return paras;
  const text = doc.body.textContent?.trim();
  return text ? text.split(/\n{2,}/) : post.contentSnippet ? [post.contentSnippet] : [];
}

/** The selected article on a sheet of paper, as on the landing page. */
export default function ArticleSheet({ post }: { post: SubstackPost }) {
  const paragraphs = useMemo(() => paragraphsOf(post), [post]);
  const [expanded, setExpanded] = useState(false);
  const shown = paragraphs.slice(0, 12);
  const collapsible = shown.length > 3;

  return (
    <article className="rounded-2xl bg-sheet px-5 py-7 text-sheet-ink sm:px-9 sm:py-9">
      <p className="text-sm text-sheet-muted">{[post.author, formatDate(post.pubDate)].filter(Boolean).join(', ')}</p>
      <h2 className="serif mt-2 text-balance text-[1.75rem] font-medium leading-tight sm:text-[2rem]">{post.title}</h2>
      <div className="serif mt-5 space-y-4 text-[1.125rem] leading-[1.65]">
        {shown.map((p, i) => (
          // Beside the drafts (wide screens) show more; above them (narrow screens) show the opening only.
          <p key={i} className={i >= 3 && !expanded ? 'hidden xl:block' : undefined}>
            {p}
          </p>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        {collapsible && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            className="inline-flex min-h-10 items-center text-[15px] font-semibold underline decoration-sheet-muted underline-offset-4 hover:decoration-sheet-ink xl:hidden"
          >
            {expanded ? 'Show less' : 'Show more of the article'}
          </button>
        )}
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center text-[15px] font-semibold underline decoration-sheet-muted underline-offset-4 hover:decoration-sheet-ink"
        >
          Read the full article
        </a>
      </div>
    </article>
  );
}
