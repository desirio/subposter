'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import AppShell from '@/components/AppShell';
import { useAuth } from '@/components/AuthProvider';
import { Notice, PageTitle, PlatformIcon } from '@/components/ui';
import { PLATFORMS, PLATFORM_INFO, toConnections, type Connections, type Platform } from '@/lib/platforms';
import type { BillingInterval, PricingPlan } from '@/lib/types';

const PLAN_NAMES: Record<PricingPlan, string> = { starter: 'Starter', plus: 'Plus', pro: 'Pro' };

type Meter = { used: number; limit: number };

function Section({ id, title, description, children }: { id: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-rule py-8 md:grid md:grid-cols-[14rem_1fr] md:gap-10">
      <div className="mb-5 md:mb-0">
        <h2 id={`${id}-title`} className="text-[17px] font-semibold">
          {title}
        </h2>
        {description && <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function UsageMeter({ label, meter }: { label: string; meter: Meter }) {
  const unlimited = meter.limit < 0;
  const pct = unlimited ? 0 : Math.min(100, (meter.used / Math.max(1, meter.limit)) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[15px]">
        <span>{label}</span>
        <span className="tabular-nums text-muted">{unlimited ? `${meter.used} used, unlimited` : `${meter.used} of ${meter.limit}`}</span>
      </div>
      {!unlimited && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-raised" role="meter" aria-valuemin={0} aria-valuemax={meter.limit} aria-valuenow={meter.used} aria-label={label}>
          <div className={`h-full rounded-full ${pct >= 100 ? 'bg-bad' : 'bg-ink/80'}`} style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  );
}

function ProfileForm({ displayName, feedUrl }: { displayName: string; feedUrl: string }) {
  const [name, setName] = useState(displayName);
  const [url, setUrl] = useState(feedUrl);
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ tone: 'good' | 'bad'; text: string } | null>(null);
  const dirty = name !== displayName || url !== feedUrl;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setResult(null);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ display_name: name, substack_url: url }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Your changes weren’t saved.');
      setResult({ tone: 'good', text: 'Saved.' });
    } catch (err) {
      setResult({ tone: 'bad', text: err instanceof Error ? err.message : 'Your changes weren’t saved.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-5">
      <div>
        <label htmlFor="name" className="field-label">
          Name
        </label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} className="field" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="feed" className="field-label">
          Feed address
        </label>
        <input id="feed" type="url" inputMode="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourname.substack.com" className="field" />
        <p className="field-hint">Your Substack, Medium or blog. Its latest articles are listed on the Write page.</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="submit" disabled={!dirty || saving} className="btn btn-primary">
          {saving ? 'Saving…' : 'Save changes'}
        </button>
        {result && (
          <span role={result.tone === 'bad' ? 'alert' : 'status'} className={`text-sm ${result.tone === 'good' ? 'text-good' : 'text-bad'}`}>
            {result.text}
          </span>
        )}
      </div>
    </form>
  );
}

function Accounts() {
  const [connections, setConnections] = useState<Connections | null>(null);
  const [busy, setBusy] = useState<Platform | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/connections');
      const data = await res.json();
      setConnections(toConnections(data.connections ?? []));
    } catch {
      setConnections({ x: false, threads: false, linkedin: false });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function disconnect(p: Platform) {
    setBusy(p);
    await fetch('/api/auth/disconnect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ platform: p }),
    }).catch(() => {});
    await load();
    setBusy(null);
  }

  return (
    <ul className="divide-y divide-rule rounded-2xl border border-rule">
      {PLATFORMS.map((p) => {
        const c = connections?.[p];
        const isConnected = c !== undefined && c !== false;
        return (
          <li key={p} className="flex items-center gap-4 px-4 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule-strong">
              <PlatformIcon platform={p} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold">{PLATFORM_INFO[p].name}</p>
              <p className="truncate text-sm text-muted">
                {connections === null ? 'Checking…' : isConnected ? (c ? `Connected as @${c}` : 'Connected') : 'Not connected'}
              </p>
            </div>
            {connections !== null &&
              (isConnected ? (
                <button type="button" onClick={() => disconnect(p)} disabled={busy === p} className="btn btn-sm btn-ghost">
                  {busy === p ? 'Disconnecting…' : 'Disconnect'}
                </button>
              ) : (
                <a href={PLATFORM_INFO[p].connectUrl} className="btn btn-sm btn-secondary">
                  Connect
                </a>
              ))}
          </li>
        );
      })}
    </ul>
  );
}

export default function SettingsView({
  email,
  displayName,
  feedUrl,
  plan,
  interval,
  hasBilling,
  usage,
  connected,
  connectError,
}: {
  email: string;
  displayName: string;
  feedUrl: string;
  plan: PricingPlan;
  interval: BillingInterval;
  hasBilling: boolean;
  usage: { articles: Meter; messages: Meter; resetAt: string | null };
  connected: string | null;
  connectError: boolean;
}) {
  const { signOut } = useAuth();
  const [portalLoading, setPortalLoading] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);
  const [notice, setNotice] = useState(connected ? 'connected' : connectError ? 'error' : null);

  async function openBilling() {
    setPortalLoading(true);
    setPortalError(null);
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || 'Billing couldn’t be opened.');
      window.location.href = data.url;
    } catch (err) {
      setPortalError(err instanceof Error ? err.message : 'Billing couldn’t be opened.');
      setPortalLoading(false);
    }
  }

  const resetDate = usage.resetAt ? new Date(usage.resetAt).toLocaleDateString(undefined, { day: 'numeric', month: 'long' }) : null;
  const connectedName = connected && connected in PLATFORM_INFO ? PLATFORM_INFO[connected as Platform].name : 'Your account';

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <PageTitle title="Settings" />

        {notice && (
          <div className="mt-6">
            <Notice tone={notice === 'connected' ? 'good' : 'bad'} onDismiss={() => setNotice(null)}>
              {notice === 'connected' ? `${connectedName} is connected.` : 'The account wasn’t connected. Try again, and allow SubPoster to post when asked.'}
            </Notice>
          </div>
        )}

        <div className="mt-8">
          <Section id="profile" title="Profile" description="Your name and the feed SubPoster reads your articles from.">
            <ProfileForm displayName={displayName} feedUrl={feedUrl} />
          </Section>

          <Section id="accounts" title="Social accounts" description="SubPoster only posts when you publish or schedule a draft.">
            <Accounts />
          </Section>

          <Section id="plan" title="Plan and usage">
            <div className="rounded-2xl border border-rule p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="serif text-2xl font-medium">{PLAN_NAMES[plan]}</p>
                <p className="text-sm text-muted">Billed {interval === 'annual' ? 'annually' : 'monthly'}</p>
              </div>
              <div className="mt-5 space-y-4">
                <UsageMeter label="Articles this month" meter={usage.articles} />
                <UsageMeter label="Assistant messages this month" meter={usage.messages} />
              </div>
              {resetDate && <p className="mt-4 text-sm text-muted">Your allowance resets on {resetDate}.</p>}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {hasBilling ? (
                  <button type="button" onClick={openBilling} disabled={portalLoading} className="btn btn-secondary">
                    {portalLoading ? 'Opening…' : 'Change plan or billing'}
                  </button>
                ) : (
                  <p className="text-sm text-muted">Billing details will appear here once your subscription starts.</p>
                )}
              </div>
              {portalError && (
                <p role="alert" className="mt-3 text-sm text-bad">
                  {portalError}
                </p>
              )}
            </div>
          </Section>

          <Section id="account" title="Account">
            <dl className="text-[15px]">
              <dt className="text-sm text-muted">Email</dt>
              <dd className="mt-0.5 break-all">{email}</dd>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/forgot-password" className="btn btn-secondary">
                Change password
              </Link>
              <button type="button" onClick={signOut} className="btn btn-ghost">
                Sign out
              </button>
            </div>
          </Section>
        </div>
      </main>
    </AppShell>
  );
}
