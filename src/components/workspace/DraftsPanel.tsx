'use client';

import Link from 'next/link';
import type { TweetFormat, TweetTone, TweetVariant } from '@/lib/types';
import type { Connections } from '@/lib/platforms';
import { Dots } from '@/components/ui';
import DraftCard from './DraftCard';

export type DraftOptions = { formats: TweetFormat[]; tone: TweetTone; includeLink: boolean };
export type ArticleDrafts = { options: DraftOptions; variants: TweetVariant[]; run: number; loading: boolean; error: string | null };

export const DEFAULT_OPTIONS: DraftOptions = { formats: ['single', 'thread'], tone: 'casual', includeLink: true };

const TONES: { value: TweetTone; label: string }[] = [
  { value: 'casual', label: 'Casual' },
  { value: 'professional', label: 'Professional' },
  { value: 'witty', label: 'Witty' },
  { value: 'inspirational', label: 'Inspirational' },
];

const FORMATS: { value: TweetFormat; label: string }[] = [
  { value: 'single', label: 'Single posts' },
  { value: 'thread', label: 'Thread' },
];

export type Usage = { used: number; limit: number };

export default function DraftsPanel({
  drafts,
  usage,
  connections,
  onOptions,
  onWrite,
}: {
  drafts: ArticleDrafts;
  usage: Usage;
  connections: Connections;
  onOptions: (options: DraftOptions) => void;
  onWrite: () => void;
}) {
  const { options, variants, loading, error, run } = drafts;
  const left = Math.max(0, usage.limit - usage.used);
  const outOfArticles = left === 0;

  const toggleFormat = (f: TweetFormat) => {
    const has = options.formats.includes(f);
    if (has && options.formats.length === 1) return; // keep at least one
    onOptions({ ...options, formats: has ? options.formats.filter((x) => x !== f) : [...options.formats, f] });
  };

  return (
    <section aria-labelledby="drafts-heading" className="space-y-4">
      <div className="surface p-4 sm:p-5">
        <h2 id="drafts-heading" className="text-[15px] font-semibold">
          Drafts
        </h2>

        <fieldset className="mt-4">
          <legend className="mb-2 text-sm text-muted">Write</legend>
          <div className="flex flex-wrap gap-2">
            {FORMATS.map((f) => (
              <button key={f.value} type="button" aria-pressed={options.formats.includes(f.value)} onClick={() => toggleFormat(f.value)} className="chip">
                {f.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="mb-2 text-sm text-muted">Tone</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup">
            {TONES.map((t) => (
              <button key={t.value} type="button" role="radio" aria-checked={options.tone === t.value} onClick={() => onOptions({ ...options, tone: t.value })} className="chip">
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="mt-4 flex min-h-10 cursor-pointer items-center gap-3 text-[15px]">
          <input
            type="checkbox"
            checked={options.includeLink}
            onChange={(e) => onOptions({ ...options, includeLink: e.target.checked })}
            className="h-4 w-4 accent-[var(--accent-strong)]"
          />
          Include a link to the article
        </label>

        <button type="button" onClick={onWrite} disabled={loading || outOfArticles} className="btn btn-primary mt-4 w-full">
          {loading ? <Dots label="Writing drafts" /> : variants.length ? 'Write new drafts' : 'Write drafts'}
        </button>
        <p className="mt-2 text-center text-[13px] text-muted">
          {outOfArticles ? (
            <>
              You’ve used all {usage.limit} articles in your plan this month.{' '}
              <Link href="/settings#plan" className="text-ink underline">
                See your plan
              </Link>
            </>
          ) : (
            `Each time you write drafts uses 1 of your ${usage.limit} articles this month. ${left} left.`
          )}
        </p>
      </div>

      {error && (
        <p role="alert" className="px-1 text-sm text-bad">
          {error}
        </p>
      )}

      {variants.map((v) => (
        <DraftCard key={`${run}-${v.id}`} variant={v} connections={connections} />
      ))}
    </section>
  );
}
