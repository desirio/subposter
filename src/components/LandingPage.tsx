import Link from 'next/link';
import { Newsreader, Schibsted_Grotesk } from 'next/font/google';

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
    meta: 'Thread of 4, scheduled Tue 9:00',
    text: 'I posted every day for a year. My newsletter grew faster the year I posted once a week.\n\nHere’s what changed (1/4)',
    count: '114 / 280',
  },
  {
    n: 2,
    platform: 'LinkedIn',
    meta: 'Single post, scheduled Wed 8:30',
    text: 'Daily posting trained me to write things that were easy to finish, not things worth reading. Once a week, I had to pick the one idea I actually cared about.',
  },
  {
    n: 3,
    platform: 'Threads',
    meta: 'Single post, draft',
    text: 'Readers don’t remember how often you showed up. They remember the one piece they forwarded to a friend.',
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

const PLANS = [
  {
    name: 'Starter',
    monthly: '12.50',
    annual: '10.25',
    limits: ['15 articles a month', '50 assistant messages a month', '3 social accounts', '1 user'],
  },
  {
    name: 'Plus',
    monthly: '28',
    annual: '22.40',
    limits: ['50 articles a month', '200 assistant messages a month', '10 social accounts', '3 users'],
  },
  {
    name: 'Pro',
    monthly: '80',
    annual: '62',
    limits: ['200 articles a month', 'Unlimited assistant messages', 'Unlimited social accounts', 'Unlimited users'],
  },
];

const primaryButton =
  'inline-flex items-center justify-center rounded-md bg-[#C2410C] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#9A3412]';

export default function LandingPage() {
  return (
    <div className={`landing ${serif.variable} ${sans.variable} min-h-screen overflow-x-hidden`}>
      {/* Navigation */}
      <header className="border-b border-[var(--rule)]">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="text-[17px] font-bold tracking-tight">SubPoster</span>
          </Link>
          <div className="flex items-center gap-5 text-[15px]">
            <a href="#pricing" className="hidden text-[var(--muted)] hover:text-[var(--ink)] sm:inline">
              Pricing
            </a>
            <Link href="/login" className="text-[var(--muted)] hover:text-[var(--ink)]">
              Sign in
            </Link>
            <Link href="/register" className={`${primaryButton} !px-4 !py-2 !text-sm`}>
              Start free trial
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <h1 className="landing-serif max-w-4xl text-balance text-[2.75rem] font-medium leading-[1.04] tracking-[-0.02em] sm:text-6xl lg:text-[5rem]">
            You write the articles. We get them read.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            SubPoster turns each new post on your Substack, Medium or RSS feed into drafts for X, Threads and
            LinkedIn. You edit them, then publish or schedule.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Link href="/register" className={primaryButton}>
              Start your 7-day free trial
            </Link>
            <p className="text-[15px] text-[var(--muted)]">Then from $10.25 a month. Cancel any time.</p>
          </div>

          {/* Article → drafts */}
          <figure className="mt-16 overflow-hidden rounded-lg border border-[var(--rule)] lg:grid lg:grid-cols-[7fr_5fr]">
            <article className="px-5 py-8 sm:px-10 sm:py-10">
              <p className="text-sm text-[var(--muted)]">The Long Draft, issue 48</p>
              <h2 className="landing-serif mt-2 text-[1.75rem] font-medium leading-tight sm:text-[2rem]">
                Why I stopped posting every day
              </h2>
              <div className="landing-serif mt-5 space-y-4 text-[1.1875rem] leading-[1.65]">
                <p>
                  For most of last year I published something every morning.{' '}
                  <Passage n={1}>I grew faster in the year I posted once a week than in the year I posted daily.</Passage>{' '}
                  The numbers surprised me, so I went back through the archive to work out why.
                </p>
                <p>
                  The daily pieces weren’t bad, but they were safe.{' '}
                  <Passage n={2}>Posting every day trained me to write things that were easy to finish, not things worth reading.</Passage>{' '}
                  The weekly schedule forced a choice.
                </p>
                <p>
                  The pieces that brought new subscribers were never the frequent ones.{' '}
                  <Passage n={3}>Readers remember the one essay they forwarded to a friend.</Passage>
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
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="flex items-baseline gap-2">
                        <span className="landing-ref !static">{d.n}</span>
                        <span className="text-[15px] font-semibold">{d.platform}</span>
                      </span>
                      <span className="text-right text-[13px] text-[var(--muted)]">{d.meta}</span>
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
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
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
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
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
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <h2 className="landing-serif text-4xl font-medium tracking-[-0.01em]">Pricing</h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">
              Every plan starts with a 7-day free trial. Prices are in US dollars; paying annually costs less.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PLANS.map((p) => (
                <div key={p.name} className="flex flex-col rounded-lg border border-[var(--rule)] p-6">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-3">
                    <span className="landing-serif text-5xl font-medium">${p.monthly}</span>
                    <span className="ml-1 text-[15px] text-[var(--muted)]">a month</span>
                  </p>
                  <p className="mt-1 text-[15px] text-[var(--muted)]">or ${p.annual} a month, billed annually</p>
                  <ul className="mt-6 space-y-2 text-[15px]">
                    {p.limits.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <Link
                    href="/register"
                    className="mt-8 inline-flex items-center justify-center rounded-md border border-[var(--ink)] px-4 py-2.5 text-[15px] font-semibold hover:bg-[var(--ink)] hover:text-white"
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
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-20 sm:px-6 md:flex-row md:items-end md:justify-between">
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
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2">
            <Logo size={20} />
            <span>&copy; {new Date().getFullYear()} SubPoster</span>
          </div>
          <div className="flex gap-6">
            <a href="#pricing" className="hover:text-[var(--ink)]">Pricing</a>
            <Link href="/login" className="hover:text-[var(--ink)]">Sign in</Link>
            <Link href="/register" className="hover:text-[var(--ink)]">Create account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
