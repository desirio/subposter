import Link from 'next/link';
import { Newsreader, Schibsted_Grotesk } from 'next/font/google';
import { CURRENCY_NAMES, formatPrice, monthlyAmount, type Currency } from '@/lib/pricing';
import type { PricingPlan } from '@/lib/types';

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

/* A highlighted passage in the sample article. `n` links it to the post drafted from it. */
function Passage({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <>
      <mark className="landing-mark" style={{ '--d': `${0.5 + n * 0.5}s` } as React.CSSProperties}>
        {children}
      </mark>
      <sup className="landing-ref">{n}</sup>
    </>
  );
}

const DRAFTS = [
  {
    n: 1,
    platform: 'X',
    meta: 'Thread of 5, scheduled Tue 9:00',
    text: 'If a hobby doesn’t make us fitter or richer, we call it a waste of time.\n\nI think that’s why so many of us can’t say what we actually enjoy.\n\nA test to try on your next holiday (1/5)',
    count: '182 / 280',
  },
  {
    n: 2,
    platform: 'LinkedIn',
    meta: 'Single post, scheduled Wed 8:30',
    text: 'Next time you’re on holiday, put away the reading list, the feeds and the phone. Let yourself be bored. Then notice which everyday things you still want to do. That’s a better clue to meaningful work than any career quiz.',
  },
  {
    n: 3,
    platform: 'Threads',
    meta: 'Single post, draft',
    text: 'Whatever you’d still choose to do on holiday, with nothing to prove, is probably what you’d love doing for a living.',
  },
];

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
  'inline-flex items-center justify-center rounded-md bg-[#C2410C] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#9A3412]';

export default function LandingPage({ currency }: { currency: Currency }) {
  const price = (plan: PricingPlan, interval: 'monthly' | 'annual') =>
    formatPrice(monthlyAmount(plan, currency, interval), currency);

  return (
    <div className={`landing ${serif.variable} ${sans.variable} min-h-screen overflow-x-hidden`}>
      {/* Navigation */}
      <header className="border-b border-[var(--rule)]">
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
            <Link href="/register" className={`${primaryButton} min-h-11 !px-4 !py-2 !text-sm`}>
              <span className="sm:hidden">Free trial</span>
              <span className="hidden sm:inline">Start free trial</span>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-24">
          <h1 className="landing-serif max-w-4xl text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.02em] sm:text-6xl lg:text-[5rem]">
            <span className="block">You write the articles.</span>
            <span className="block">We get them read.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            SubPoster turns each new post on your Substack, Medium or RSS feed into drafts for X, Threads and
            LinkedIn. You edit them, then publish or schedule.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Link href="/register" className={primaryButton}>
              Start your 7-day free trial
            </Link>
            <p className="text-pretty text-[15px] text-[var(--muted)]">Then from {price('starter', 'annual')} a month. Cancel any time.</p>
          </div>

          {/* Article → drafts */}
          <figure className="mt-12 sm:mt-16 overflow-hidden rounded-lg border border-[var(--rule)] lg:grid lg:grid-cols-[7fr_5fr]">
            <article className="px-5 py-8 sm:px-10 sm:py-10">
              <p className="text-sm text-[var(--muted)]">Mapping Tomorrow, by Alex Lazar</p>
              <h2 className="landing-serif mt-2 text-[1.75rem] font-medium leading-tight sm:text-[2rem]">
                <a
                  href="https://the1percentbetterclub.substack.com/p/how-to-find-your-purpose-within-the"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  How the Holiday Theory helps you find your purpose
                </a>
              </h2>
              <div className="landing-serif mt-5 space-y-4 text-[1.1875rem] leading-[1.65]">
                <p>
                  We don’t do hobbies that do not make us feel productive, improving our body or bank account.{' '}
                  <Passage n={1}>Anything that the society deems unproductive is automatically classed as a waste of time, and maybe even weird.</Passage>
                </p>
                <p>
                  Put aside your holiday reading list, along with your scrolling on social media, and the phone
                  altogether. <Passage n={2}>And just allow yourself to be bored.</Passage>
                </p>
                <p>
                  <Passage n={3}>Whatever comes to mind after some thought, is the thing that you would love to do for a living</Passage>,
                  to live a life that would make you feel like you are always on holiday.
                </p>
              </div>
            </article>

            <div className="border-t border-[var(--rule)] bg-[var(--panel)] px-4 py-6 sm:px-6 lg:border-l lg:border-t-0">
              <figcaption className="mb-4 text-sm font-medium text-[var(--muted)]">
                Drafts from this article
              </figcaption>
              <ol className="space-y-3">
                {DRAFTS.map((d) => (
                  <li
                    key={d.platform}
                    className="landing-draft rounded-md border border-[var(--rule)] bg-white p-4"
                    style={{ '--d': `${0.8 + d.n * 0.5}s` } as React.CSSProperties}
                  >
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                      <span className="flex items-baseline gap-2">
                        <span className="landing-ref !static">{d.n}</span>
                        <span className="text-[15px] font-semibold">{d.platform}</span>
                      </span>
                      <span className="text-[13px] text-[var(--muted)] sm:text-right">{d.meta}</span>
                    </div>
                    <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed">{d.text}</p>
                    {d.count && <p className="mt-2 text-right text-[13px] text-[var(--muted)]">{d.count}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </figure>
        </section>

        {/* What it does */}
        <section className="border-t border-[var(--rule)]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-20 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
            <h2 className="landing-serif text-4xl font-medium leading-tight tracking-[-0.01em]">
              Less time copying, pasting and trimming to 280 characters.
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
        <section className="border-t border-[var(--rule)] bg-[var(--panel)]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20 sm:px-6 lg:py-24">
            <h2 className="landing-serif text-4xl font-medium tracking-[-0.01em]">Set up in a few minutes</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="landing-serif text-4xl leading-none text-[#C2410C]">{i + 1}</span>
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
        <section id="pricing" className="scroll-mt-4 border-t border-[var(--rule)]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20 sm:px-6 lg:py-28">
            <h2 className="landing-serif text-4xl font-medium tracking-[-0.01em]">Pricing</h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">
              Every plan starts with a 7-day free trial. Prices are in {CURRENCY_NAMES[currency]}; paying annually costs less.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PLANS.map((p) => (
                <div key={p.name} className="flex flex-col rounded-lg border border-[var(--rule)] p-6">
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
                    className="mt-8 inline-flex min-h-11 items-center justify-center rounded-md border border-[var(--ink)] px-4 py-2.5 text-[15px] font-semibold hover:bg-[var(--ink)] hover:text-white"
                  >
                    Try {p.name} free
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="border-t border-[var(--rule)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:py-20 sm:px-6 md:flex-row md:items-end md:justify-between">
            <h2 className="landing-serif max-w-2xl text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
              Your next article is already written. Let more people read it.
            </h2>
            <Link href="/register" className={`${primaryButton} shrink-0`}>
              Start your 7-day free trial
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
