import Link from 'next/link';
import { Newsreader, Schibsted_Grotesk } from 'next/font/google';
import { formatPrice, maxAnnualSavingPercent, monthlyAmount, type Currency } from '@/lib/pricing';
import type { PricingPlan } from '@/lib/types';
import DraftDemo from './DraftDemo';
import HeroFan, { HeroFanCompact } from './HeroFan';

const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-landing-serif',
});
const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-landing-sans' });

function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="8" fill="#F97316" />
      <path d="M8 22V10l8 6 8-6v12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FEATURES = [
  {
    title: 'Reads your feed',
    body: 'Add your Substack, Medium or RSS feed once. Your latest articles are listed every time you open SubPoster.',
  },
  {
    title: 'Writes for each platform',
    body: 'Threads for X, single posts for LinkedIn and Threads, each within the platform’s length limit. Choose a casual, professional, witty or inspirational tone.',
  },
  {
    title: 'Waits for your approval',
    body: 'Every draft can be edited. Nothing is posted until you publish it or schedule it.',
  },
  {
    title: 'Publishes now or later',
    body: 'Post straight away, or schedule each draft for the time you want it to go out.',
  },
  {
    title: 'Helps you plan',
    body: 'Ask the assistant to plan a launch campaign for an article, suggest when to post, or match drafts to your writing voice.',
  },
];

const STEPS = [
  { title: 'Add your feed', body: 'Paste the link to your Substack, Medium or any RSS feed.' },
  { title: 'Connect your accounts', body: 'Sign in to X, Threads and LinkedIn so SubPoster can post for you.' },
  { title: 'Pick an article', body: 'Choose a tone, edit the drafts, then publish or schedule them.' },
];

const PLANS: { plan: PricingPlan; name: string; limits: string[] }[] = [
  {
    plan: 'starter',
    name: 'Starter',
    limits: ['15 articles a month', '50 assistant messages a month', '3 social accounts', '1 user'],
  },
  {
    plan: 'plus',
    name: 'Plus',
    limits: ['50 articles a month', '200 assistant messages a month', '10 social accounts', '3 users'],
  },
  {
    plan: 'pro',
    name: 'Pro',
    limits: ['200 articles a month', 'Unlimited assistant messages', 'Unlimited social accounts', 'Unlimited users'],
  },
];

const primaryButton =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--ink)] px-6 py-3 text-[15px] font-semibold text-[var(--bg)] transition-colors hover:bg-white';
const secondaryButton =
  'inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--rule-strong)] px-6 py-3 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--raised)]';

export default function LandingPage({ currency }: { currency: Currency }) {
  const price = (plan: PricingPlan, interval: 'monthly' | 'annual') =>
    formatPrice(monthlyAmount(plan, currency, interval), currency);

  return (
    <div className={`landing ${serif.variable} ${sans.variable} min-h-screen overflow-x-hidden`}>
      {/* Navigation */}
      <header className="landing-nav sticky top-0 z-20">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5">
            <Logo />
            <span className="text-[17px] font-bold tracking-tight">SubPoster</span>
          </Link>
          <div className="flex items-center gap-1 whitespace-nowrap text-[15px] sm:gap-3">
            <a href="#pricing" className="hidden min-h-11 items-center px-2 text-[var(--muted)] hover:text-[var(--ink)] sm:inline-flex">
              Pricing
            </a>
            <Link href="/login" className="inline-flex min-h-11 items-center px-2 text-[var(--muted)] hover:text-[var(--ink)]">
              Sign in
            </Link>
            <Link href="/register" className={`${primaryButton} ml-1 !px-4 !py-2 !text-sm`}>
              Try it now
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="landing-hero-glow" />
          <HeroFan />
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pb-24 sm:pt-28">
            <h1 className="landing-serif mx-auto max-w-4xl text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.02em] sm:text-6xl lg:text-[5rem]">
              <span className="landing-rise block" style={{ '--d': '0.1s' } as React.CSSProperties}>
                You write the articles.
              </span>
              <span className="landing-rise block text-[var(--muted)]" style={{ '--d': '0.3s' } as React.CSSProperties}>
                We get them read.
              </span>
            </h1>
            <p
              className="landing-rise mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--muted)] sm:text-xl"
              style={{ '--d': '0.5s' } as React.CSSProperties}
            >
              SubPoster turns each new post on your Substack, Medium or RSS feed into drafts for X, Threads and
              LinkedIn. You edit them, then publish or schedule.
            </p>
            <div
              className="landing-rise mt-9 flex flex-col items-center gap-3"
              style={{ '--d': '0.65s' } as React.CSSProperties}
            >
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link href="/register" className={primaryButton}>
                  Try it now
                </Link>
                <a href="#how-it-works" className={secondaryButton}>
                  See how it works
                </a>
              </div>
              <p className="text-pretty text-sm text-[var(--muted)]">
                Free for 7 days, then from {price('starter', 'annual')} a month. Cancel any time.
              </p>
            </div>

            <div className="landing-rise" style={{ '--d': '0.85s' } as React.CSSProperties}>
              <HeroFanCompact />
              <DraftDemo />
            </div>
          </div>
        </section>

        {/* What it does */}
        <section className="border-t border-[var(--rule)]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-20 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
            <h2 className="landing-serif text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl lg:text-[3.25rem]">
              <span className="landing-scrub">Less time copying, pasting and trimming to 280 characters.</span>
            </h2>
            <dl className="divide-y divide-[var(--rule)]">
              {FEATURES.map((f) => (
                <div key={f.title} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="text-[17px] font-semibold">{f.title}</dt>
                  <dd className="text-[17px] leading-relaxed text-[var(--muted)]">{f.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Getting started (a real sequence, so numbered) */}
        <section id="how-it-works" className="scroll-mt-16 border-t border-[var(--rule)] bg-[var(--panel)]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20 sm:px-6 lg:py-24">
            <h2 className="landing-serif text-4xl font-medium tracking-[-0.01em]">Set up in a few minutes</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="landing-serif text-4xl leading-none text-[var(--accent)]">{i + 1}</span>
                  <div>
                    <h3 className="text-[17px] font-semibold">{s.title}</h3>
                    <p className="mt-1 text-[17px] leading-relaxed text-[var(--muted)]">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-16 border-t border-[var(--rule)]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20 sm:px-6 lg:py-28">
            <h2 className="landing-serif text-4xl font-medium tracking-[-0.01em]">Pricing</h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">
              Try any plan free for 7 days. Pay annually and save up to {maxAnnualSavingPercent(currency)}%.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PLANS.map((p) => (
                <div key={p.name} className="flex flex-col rounded-xl border border-[var(--rule)] bg-[var(--panel)] p-6">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-3">
                    <span className="landing-serif text-5xl font-medium">{price(p.plan, 'monthly')}</span>
                    <span className="ml-1 text-[15px] text-[var(--muted)]">a month</span>
                  </p>
                  <p className="mt-1 text-[15px] text-[var(--muted)]">or {price(p.plan, 'annual')} a month, billed annually</p>
                  <ul className="mt-6 space-y-2 text-[15px]">
                    {p.limits.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <Link
                    href="/register"
                    className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--rule-strong)] px-4 py-2.5 text-[15px] font-semibold transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                  >
                    Try {p.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="relative isolate overflow-hidden border-t border-[var(--rule)]">
          <div aria-hidden="true" className="landing-glow" />
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-4 py-20 text-center sm:px-6 sm:py-28">
            <h2 className="landing-serif text-balance text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
              Your next article is already written. Let more people read it.
            </h2>
            <Link href="/register" className={primaryButton}>
              Try it now
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--rule)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2">
            <Logo size={20} />
            <span>&copy; {new Date().getFullYear()} SubPoster</span>
          </div>
          <div className="-mx-2 flex flex-wrap">
            <a href="#pricing" className="inline-flex min-h-11 items-center px-2 hover:text-[var(--ink)]">Pricing</a>
            <Link href="/login" className="inline-flex min-h-11 items-center px-2 hover:text-[var(--ink)]">Sign in</Link>
            <Link href="/register" className="inline-flex min-h-11 items-center px-2 hover:text-[var(--ink)]">Create account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
