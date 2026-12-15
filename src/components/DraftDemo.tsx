'use client';

import { useEffect, useRef, useState } from 'react';

const DRAFTS = [
  {
    platform: 'X',
    meta: 'Thread of 5, scheduled Tue 9:00',
    text: 'If a hobby doesn’t make us fitter or richer, we call it a waste of time.\n\nI think that’s why so many of us can’t say what we actually enjoy.\n\nA test to try on your next holiday (1/5)',
    limit: 280,
  },
  {
    platform: 'LinkedIn',
    meta: 'Single post, scheduled Wed 8:30',
    text: 'Next time you’re on holiday, put away the reading list, the feeds and the phone. Let yourself be bored. Then notice which everyday things you still want to do. That’s a better clue to meaningful work than any career quiz.',
  },
  {
    platform: 'Threads',
    meta: 'Single post, draft',
    text: 'Whatever you’d still choose to do on holiday, with nothing to prove, is probably what you’d love doing for a living.',
  },
];

const ALL_TYPED = DRAFTS.map((d) => d.text.length);

/**
 * The sample article and the drafts made from it. When it scrolls into view, each
 * passage is highlighted in turn and its draft types itself out. With reduced motion
 * everything is shown straight away.
 */
export default function DraftDemo() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const [marked, setMarked] = useState(0);
  const [typed, setTyped] = useState<number[]>(() => DRAFTS.map(() => 0));
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMarked(DRAFTS.length);
      setTyped(ALL_TYPED);
      setDone(true);
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    const type = (i: number) =>
      new Promise<void>((resolve) => {
        const len = DRAFTS[i].text.length;
        const duration = Math.min(1800, 500 + len * 6);
        const t0 = Date.now();
        timer = setInterval(() => {
          const k = cancelled ? 1 : Math.min(1, (Date.now() - t0) / duration);
          if (!cancelled) setTyped((prev) => prev.map((v, j) => (j === i ? Math.round(len * k) : v)));
          if (k === 1) {
            clearInterval(timer);
            resolve();
          }
        }, 30);
      });

    (async () => {
      setDone(false);
      setMarked(0);
      setTyped(DRAFTS.map(() => 0));
      await sleep(400);
      for (let i = 0; i < DRAFTS.length; i++) {
        if (cancelled) return;
        setMarked(i + 1);
        await sleep(800);
        if (cancelled) return;
        await type(i);
        await sleep(250);
      }
      if (!cancelled) setDone(true);
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      clearInterval(timer);
    };
  }, [started, run]);

  const ready = typed.filter((t, i) => t === ALL_TYPED[i]).length;

  // Called as a function, not rendered as <Passage>, so the marks keep their identity
  // between renders and the highlight transition runs.
  const passage = (n: number, children: React.ReactNode) => (
    <>
      <mark className={`landing-mark${marked >= n ? ' is-on' : ''}`}>{children}</mark>
      <sup className="landing-ref">{n}</sup>
    </>
  );

  return (
    <figure ref={ref} className="landing-window mt-14 sm:mt-20">
      {/* Window bar */}
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[var(--rule)] px-4 py-2 text-[13px] text-[var(--muted)]">
        <span className="truncate">the1percentbetterclub.substack.com</span>
        <span aria-live="polite" className="flex items-center gap-2">
          {done ? (
            <>
              <span>{DRAFTS.length} drafts ready</span>
              <button
                type="button"
                onClick={() => setRun((r) => r + 1)}
                className="inline-flex min-h-9 items-center rounded-full px-2.5 text-[var(--ink)] hover:bg-[var(--raised)] motion-reduce:hidden"
              >
                Replay
              </button>
            </>
          ) : (
            <span>{started && marked > 0 ? `Drafting ${Math.min(ready + 1, DRAFTS.length)} of ${DRAFTS.length}` : 'New article'}</span>
          )}
        </span>
      </div>

      <div className="grid gap-3 p-3 lg:grid-cols-[7fr_5fr]">
        {/* The article, on paper */}
        <article className="landing-sheet rounded-lg px-5 py-7 text-left sm:px-9 sm:py-9">
          <p className="text-sm text-[var(--sheet-muted)]">Mapping Tomorrow, by Alex Lazar</p>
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
              {passage(1, 'Anything that the society deems unproductive is automatically classed as a waste of time, and maybe even weird.')}
            </p>
            <p>
              Put aside your holiday reading list, along with your scrolling on social media, and the phone altogether.{' '}
              {passage(2, 'And just allow yourself to be bored.')}
            </p>
            <p>
              {passage(3, 'Whatever comes to mind after some thought, is the thing that you would love to do for a living')},
              to live a life that would make you feel like you are always on holiday.
            </p>
          </div>
        </article>

        {/* The drafts */}
        <div className="px-1 py-2 text-left sm:px-2">
          <figcaption className="mb-3 px-1 text-sm text-[var(--muted)]">Drafts from this article</figcaption>
          <ol className="space-y-3">
            {DRAFTS.map((d, i) => {
              const n = i + 1;
              const count = typed[i];
              const active = marked >= n;
              const typing = active && count > 0 && count < ALL_TYPED[i];
              return (
                <li key={d.platform} className={`landing-card rounded-lg p-4${active ? ' is-on' : ''}`}>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                    <span className="flex items-baseline gap-2">
                      <span className="landing-ref !static">{n}</span>
                      <span className="text-[15px] font-semibold">{d.platform}</span>
                    </span>
                    <span className="text-[13px] text-[var(--muted)] sm:text-right">{d.meta}</span>
                  </div>
                  <p className="relative mt-2 whitespace-pre-line text-[15px] leading-relaxed">
                    <span className="sr-only">{d.text}</span>
                    <span aria-hidden="true" className="invisible">{d.text}</span>
                    <span aria-hidden="true" className="absolute inset-0">
                      {d.text.slice(0, count)}
                      {typing && <span className="landing-caret" />}
                    </span>
                    {active && count === 0 && (
                      <span aria-hidden="true" className="landing-dots absolute left-0 top-0">
                        <span />
                        <span />
                        <span />
                      </span>
                    )}
                  </p>
                  {d.limit && (
                    <p className="mt-2 text-right text-[13px] tabular-nums text-[var(--muted)]">
                      {count} / {d.limit}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </figure>
  );
}
