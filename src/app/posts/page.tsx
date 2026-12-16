'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import AppShell from '@/components/AppShell';
import { Dots, PageTitle, PlatformIcon } from '@/components/ui';
import { PLATFORM_INFO, type Platform } from '@/lib/platforms';

interface Post {
  id: string;
  platform: Platform;
  format: 'single' | 'thread';
  content: { tweets: string[] };
  status: 'draft' | 'scheduled' | 'posted' | 'failed';
  scheduled_at: string | null;
  posted_at: string | null;
  error_message: string | null;
  created_at: string;
}

const FILTERS = [
  { value: '', label: 'All' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'draft', label: 'Drafts' },
  { value: 'posted', label: 'Posted' },
  { value: 'failed', label: 'Failed' },
] as const;

const STATUS: Record<Post['status'], { label: string; dot: string }> = {
  scheduled: { label: 'Scheduled', dot: 'bg-accent' },
  draft: { label: 'Draft', dot: 'bg-faint' },
  posted: { label: 'Posted', dot: 'bg-good' },
  failed: { label: 'Failed', dot: 'bg-bad' },
};

const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

function describeTime(p: Post) {
  if (p.status === 'scheduled' && p.scheduled_at) return `Goes out ${when(p.scheduled_at)}`;
  if (p.status === 'posted' && p.posted_at) return `Posted ${when(p.posted_at)}`;
  if (p.status === 'failed' && p.scheduled_at) return `Was due ${when(p.scheduled_at)}`;
  return `Saved ${when(p.created_at)}`;
}

function PostRow({ post, onChanged }: { post: Post; onChanged: () => void }) {
  const [busy, setBusy] = useState(false);
  const [scheduling, setScheduling] = useState(false);
  const [time, setTime] = useState('');
  const [error, setError] = useState<string | null>(null);
  const info = PLATFORM_INFO[post.platform];
  const status = STATUS[post.status];

  async function act(method: 'PATCH' | 'DELETE', body?: object) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/scheduled-posts/${post.id}`, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'That didn’t work.');
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'That didn’t work.');
      setBusy(false);
    }
  }

  return (
    <li className="py-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="inline-flex items-center gap-2 font-semibold">
          <PlatformIcon platform={post.platform} className="h-3.5 w-3.5" />
          {info?.name ?? post.platform}
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted">
          <span className={`h-2 w-2 rounded-full ${status.dot}`} aria-hidden="true" />
          {status.label}
        </span>
        <span className="text-muted">{post.format === 'thread' ? `Thread of ${post.content.tweets.length}` : 'Single post'}</span>
        <span className="w-full text-muted sm:ml-auto sm:w-auto">{describeTime(post)}</span>
      </div>

      <p className="mt-2 line-clamp-3 whitespace-pre-line text-[15px] leading-relaxed">{post.content.tweets[0]}</p>
      {post.error_message && <p className="mt-2 text-sm text-bad">{post.error_message}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-bad">{error}</p>}

      {post.status !== 'posted' && (
        <div className="mt-3 flex flex-wrap gap-2">
          {post.status === 'scheduled' ? (
            <button type="button" disabled={busy} onClick={() => act('PATCH', { status: 'draft', scheduled_at: null })} className="btn btn-sm btn-secondary">
              Unschedule
            </button>
          ) : (
            <button type="button" disabled={busy} onClick={() => setScheduling((s) => !s)} aria-expanded={scheduling} className="btn btn-sm btn-secondary">
              {post.status === 'failed' ? 'Reschedule' : 'Schedule'}
            </button>
          )}
          <button type="button" disabled={busy} onClick={() => act('DELETE')} className="btn btn-sm btn-ghost">
            Delete
          </button>
        </div>
      )}

      {scheduling && (
        <form
          className="mt-3 flex flex-wrap items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (time) act('PATCH', { status: 'scheduled', scheduled_at: new Date(time).toISOString() });
          }}
        >
          <div className="min-w-[13rem]">
            <label htmlFor={`when-${post.id}`} className="mb-1.5 block text-sm text-muted">
              Post on {info?.name} at
            </label>
            <input id={`when-${post.id}`} type="datetime-local" required value={time} onChange={(e) => setTime(e.target.value)} className="field" />
          </div>
          <button type="submit" disabled={!time || busy} className="btn btn-sm btn-primary">
            Schedule post
          </button>
        </form>
      )}
    </li>
  );
}

export default function PostsPage() {
  const [filter, setFilter] = useState<string>('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch(filter ? `/api/scheduled-posts?status=${filter}` : '/api/scheduled-posts');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Your posts couldn’t be loaded.');
      setPosts(data.posts ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your posts couldn’t be loaded.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    setLoading(true);
    load();
  }, [load]);

  const emptyText: Record<string, string> = {
    '': 'Nothing here yet. Drafts you save and posts you schedule or publish will be listed here.',
    scheduled: 'No posts are scheduled.',
    draft: 'No saved drafts.',
    posted: 'Nothing has been posted yet.',
    failed: 'No failed posts.',
  };

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <PageTitle title="Posts" description="Your saved drafts, scheduled posts and everything SubPoster has published for you." />

        <div role="tablist" aria-label="Show" className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button key={f.value} role="tab" type="button" aria-selected={filter === f.value} onClick={() => setFilter(f.value)} className="chip">
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {loading ? (
            <p className="py-10 text-sm text-muted">
              <Dots label="Loading posts" />
            </p>
          ) : error ? (
            <p role="alert" className="py-10 text-sm text-bad">
              {error}
            </p>
          ) : posts.length === 0 ? (
            <div className="py-10">
              <p className="text-[15px] text-muted">{emptyText[filter]}</p>
              {filter === '' && (
                <Link href="/" className="btn btn-secondary mt-4">
                  Write posts from an article
                </Link>
              )}
            </div>
          ) : (
            <ul className="divide-y divide-rule border-t border-rule">
              {posts.map((p) => (
                <PostRow key={p.id} post={p} onChanged={load} />
              ))}
            </ul>
          )}
        </div>
      </main>
    </AppShell>
  );
}
