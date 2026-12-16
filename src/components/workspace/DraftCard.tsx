'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import type { TweetVariant } from '@/lib/types';
import { PLATFORMS, PLATFORM_INFO, type Connections, type Platform } from '@/lib/platforms';
import { PlatformIcon } from '@/components/ui';

type Feedback = { tone: 'good' | 'bad'; text: string; postsLink?: boolean } | null;

/** A textarea that grows with its text, so the whole draft is always visible. */
function GrowingTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [props.value]);
  return <textarea ref={ref} rows={2} {...props} />;
}

function defaultPlatform(connections: Connections, isThread: boolean): Platform {
  const usable = PLATFORMS.filter((p) => !isThread || PLATFORM_INFO[p].threads);
  return usable.find((p) => connections[p] !== false) ?? usable[0];
}

function formatWhen(iso: string) {
  return new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

/** One editable draft: pick where it goes, then post, schedule, save or copy it. */
export default function DraftCard({ variant, connections }: { variant: TweetVariant; connections: Connections }) {
  const isThread = variant.format === 'thread';
  const [texts, setTexts] = useState<string[]>(variant.tweets);
  const [platform, setPlatform] = useState<Platform>(() => defaultPlatform(connections, isThread));
  const [busy, setBusy] = useState<null | 'post' | 'schedule' | 'save'>(null);
  const [scheduling, setScheduling] = useState(false);
  const [when, setWhen] = useState('');
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [copied, setCopied] = useState(false);

  const info = PLATFORM_INFO[platform];
  const connected = connections[platform] !== false;
  const over = texts.some((t) => t.length > info.limit);
  const empty = texts.every((t) => !t.trim());

  const update = (i: number, value: string) => setTexts((prev) => prev.map((t, j) => (j === i ? value : t)));

  async function post() {
    setBusy('post');
    setFeedback(null);
    try {
      const res = await fetch(info.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tweets: texts, format: variant.format }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || `${info.name} didn’t accept the post.`);
      setFeedback({ tone: 'good', text: `Posted to ${info.name}.` });
    } catch (err) {
      setFeedback({ tone: 'bad', text: `Not posted. ${err instanceof Error ? err.message : ''}`.trim() });
    } finally {
      setBusy(null);
    }
  }

  async function save(status: 'draft' | 'scheduled') {
    setBusy(status === 'draft' ? 'save' : 'schedule');
    setFeedback(null);
    try {
      const scheduledAt = status === 'scheduled' ? new Date(when).toISOString() : undefined;
      const res = await fetch('/api/scheduled-posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, format: variant.format, content: { tweets: texts }, status, scheduledAt }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'The server didn’t save it.');
      }
      if (status === 'scheduled') {
        setScheduling(false);
        setWhen('');
        setFeedback({ tone: 'good', text: `Scheduled for ${formatWhen(scheduledAt!)} on ${info.name}.`, postsLink: true });
      } else {
        setFeedback({ tone: 'good', text: 'Saved as a draft.', postsLink: true });
      }
    } catch (err) {
      setFeedback({ tone: 'bad', text: `Not saved. ${err instanceof Error ? err.message : ''}`.trim() });
    } finally {
      setBusy(null);
    }
  }

  async function copy() {
    const text = isThread ? texts.map((t, i) => `${i + 1}/${texts.length} ${t}`).join('\n\n') : texts[0];
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const minWhen = new Date(Date.now() + 5 * 60_000 - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 16);

  return (
    <article className="surface p-4 sm:p-5">
      <header className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold">{variant.label.replace(/^variant\s*\d+\s*[:.-]\s*/i, '')}</h3>
        <span className="shrink-0 text-[13px] text-muted">{isThread ? `Thread of ${texts.length}` : 'Single post'}</span>
      </header>

      <ol className="mt-3 space-y-3">
        {texts.map((t, i) => (
          <li key={i} className={isThread ? 'grid grid-cols-[1.5rem_1fr] gap-2' : ''}>
            {isThread && <span className="pt-2.5 text-right text-[13px] tabular-nums text-faint">{i + 1}</span>}
            <div>
              <label className="sr-only" htmlFor={`${variant.id}-${i}`}>
                {isThread ? `Post ${i + 1} of ${texts.length}` : 'Post text'}
              </label>
              <GrowingTextarea
                id={`${variant.id}-${i}`}
                value={t}
                onChange={(e) => update(i, e.target.value)}
                className="w-full resize-none overflow-hidden rounded-xl border border-transparent bg-raised px-3 py-2.5 text-[15px] leading-relaxed text-ink hover:border-rule-strong focus:border-accent/70 focus:outline-none"
              />
              <p className={`mt-1 text-right text-[13px] tabular-nums ${t.length > info.limit ? 'text-bad' : 'text-faint'}`}>
                {t.length} / {info.limit}
                {t.length > info.limit && <span className="sr-only"> characters, over the {info.name} limit</span>}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <fieldset className="mt-3">
        <legend className="mb-2 text-sm text-muted">Post to</legend>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((p) => {
            const unsupported = isThread && !PLATFORM_INFO[p].threads;
            return (
              <button
                key={p}
                type="button"
                aria-pressed={platform === p}
                disabled={unsupported}
                title={unsupported ? `${PLATFORM_INFO[p].name} doesn’t support threads` : undefined}
                onClick={() => {
                  setPlatform(p);
                  setFeedback(null);
                }}
                className="chip gap-2 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <PlatformIcon platform={p} className="h-3.5 w-3.5" />
                {PLATFORM_INFO[p].name}
                {connections[p] === false && !unsupported && <span className="text-faint">not connected</span>}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {connected ? (
          <button type="button" onClick={post} disabled={!!busy || over || empty} className="btn btn-sm btn-primary">
            {busy === 'post' ? 'Posting…' : `Post to ${info.name}`}
          </button>
        ) : (
          <Link href="/settings#accounts" className="btn btn-sm btn-primary">
            Connect {info.name}
          </Link>
        )}
        <button type="button" onClick={() => setScheduling((s) => !s)} aria-expanded={scheduling} disabled={!!busy || over || empty} className="btn btn-sm btn-secondary">
          Schedule
        </button>
        <button type="button" onClick={() => save('draft')} disabled={!!busy || empty} className="btn btn-sm btn-ghost">
          {busy === 'save' ? 'Saving…' : 'Save draft'}
        </button>
        <button type="button" onClick={copy} className="btn btn-sm btn-ghost">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      {over && <p className="mt-2 text-sm text-bad">Shorten the text to {info.limit} characters to post it to {info.name}.</p>}

      {scheduling && (
        <form
          className="mt-3 flex flex-wrap items-end gap-2 border-t border-rule pt-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (when) save('scheduled');
          }}
        >
          <div className="min-w-[13rem] flex-1">
            <label htmlFor={`${variant.id}-when`} className="mb-1.5 block text-sm text-muted">
              Post on {info.name} at
            </label>
            <input id={`${variant.id}-when`} type="datetime-local" min={minWhen} value={when} onChange={(e) => setWhen(e.target.value)} required className="field" />
          </div>
          <button type="submit" disabled={!when || !!busy} className="btn btn-sm btn-primary">
            {busy === 'schedule' ? 'Scheduling…' : 'Schedule post'}
          </button>
          {!connected && <p className="w-full text-sm text-muted">Connect {info.name} before then, or the post won’t go out.</p>}
        </form>
      )}

      {feedback && (
        <p role={feedback.tone === 'bad' ? 'alert' : 'status'} className={`mt-3 text-sm ${feedback.tone === 'good' ? 'text-good' : 'text-bad'}`}>
          {feedback.text}{' '}
          {feedback.postsLink && (
            <Link href="/posts" className="text-ink underline">
              View in Posts
            </Link>
          )}
        </p>
      )}
    </article>
  );
}
