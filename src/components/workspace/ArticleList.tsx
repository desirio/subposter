'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { SubstackPost } from '@/lib/types';
import { Dots } from '@/components/ui';

export function formatDate(value: string) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** Form for adding the feed when none is saved yet. */
function AddFeed({ onSubmit, error }: { onSubmit: (url: string) => void; error: string | null }) {
  const [url, setUrl] = useState('');
  return (
    <form
      className="px-4 py-8 sm:px-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (url.trim()) onSubmit(url.trim());
      }}
    >
      <h2 className="serif text-2xl font-medium">Add your feed</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        Paste the address of your Substack, Medium or blog. Your latest articles will be listed here each time you open SubPoster.
      </p>
      <label htmlFor="feed-url" className="field-label mt-5">
        Feed or publication address
      </label>
      <input id="feed-url" type="url" inputMode="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourname.substack.com" className="field" />
      {error && <p className="mt-2 text-sm text-bad">{error}</p>}
      <button type="submit" className="btn btn-primary mt-4 w-full">
        Load articles
      </button>
    </form>
  );
}

export default function ArticleList({
  feedUrl,
  posts,
  loading,
  error,
  selectedId,
  onSelect,
  onAddFeed,
  onReload,
}: {
  feedUrl: string | null;
  posts: SubstackPost[];
  loading: boolean;
  error: string | null;
  selectedId: string | null;
  onSelect: (post: SubstackPost) => void;
  onAddFeed: (url: string) => void;
  onReload: () => void;
}) {
  if (!feedUrl) return <AddFeed onSubmit={onAddFeed} error={error} />;

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-rule px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold">Articles</h2>
          <p className="truncate text-[13px] text-muted">{hostOf(feedUrl)}</p>
        </div>
        <div className="flex shrink-0 items-center">
          <button type="button" onClick={onReload} disabled={loading} className="btn btn-sm btn-ghost">
            Refresh
          </button>
          <Link href="/settings#profile" className="btn btn-sm btn-ghost">
            Change
          </Link>
        </div>
      </div>

      {loading && posts.length === 0 && (
        <p className="px-5 py-10 text-sm text-muted">
          <Dots label="Loading your articles" />
        </p>
      )}

      {error && (
        <div className="px-5 py-6 text-sm">
          <p className="text-bad">{error}</p>
          <button type="button" onClick={onReload} className="btn btn-sm btn-secondary mt-3">
            Try again
          </button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="px-5 py-10 text-[15px] leading-relaxed text-muted">
          No articles found at this address. Check it’s your publication’s home page or RSS feed, then{' '}
          <Link href="/settings#profile" className="text-ink underline">
            change it in Settings
          </Link>
          .
        </p>
      )}

      <ul className="divide-y divide-rule">
        {posts.map((post) => {
          const selected = post.id === selectedId;
          return (
            <li key={post.id}>
              <button
                type="button"
                onClick={() => onSelect(post)}
                aria-current={selected ? 'true' : undefined}
                className="relative block w-full px-4 py-4 text-left hover:bg-panel aria-[current=true]:bg-raised sm:px-5"
              >
                {selected && <span aria-hidden="true" className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-accent" />}
                <span className="serif line-clamp-2 text-[1.125rem] font-medium leading-snug">{post.title}</span>
                <span className="mt-1 block text-[13px] text-muted">{formatDate(post.pubDate)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
