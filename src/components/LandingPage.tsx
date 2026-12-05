'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import Link from 'next/link';

/* ───────────────────────────── AnimateIn ───────────────────────────── */
function AnimateIn({ children, className = '', style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ${visible ? 'animate-fade-in-up' : 'opacity-0 translate-y-6'}`}
      style={style}
    >
      {children}
    </div>
  );
}

/* ───────────────────────────── Logo SVG ───────────────────────────── */
function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <rect width="32" height="32" rx="8" fill="#F97316" />
      <path d="M8 22V10l8 6 8-6v12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ──────────────────────────── Feature icons ────────────────────────── */
const featureIcons = {
  creative: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
  ),
  platforms: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
    </svg>
  ),
  rss: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 0 0-7.5-7.5H4.5m0 0v-.75a11.25 11.25 0 0 1 11.25-11.25h.75m-12 12h.008v.008H4.5v-.008ZM4.5 19.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
    </svg>
  ),
  schedule: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  ),
};

/* ──────────────────────────── Main Component ──────────────────────── */
export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden"
      style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.03) 1px, transparent 0)', backgroundSize: '40px 40px' }}
    >
      {/* ── Navigation ── */}
      <nav className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="text-base font-display font-bold text-white tracking-tight">SubPoster</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Sign in</Link>
            <Link href="/register" className="text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 px-4 py-2 rounded-lg transition-colors">
              Get Started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="sm:hidden p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              {mobileMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-gray-800/60 px-4 py-4 space-y-3 bg-gray-950/95 backdrop-blur-xl">
            <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-300 hover:text-white py-2">Sign in</Link>
            <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 px-4 py-2.5 rounded-lg text-center transition-colors">
              Get Started
            </Link>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 text-center overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-500/[0.07] blur-3xl animate-float-orb" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-600/[0.05] blur-3xl animate-float-orb-slow" style={{ animationDelay: '-8s' }} />
          <div className="absolute bottom-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-brand-400/[0.05] blur-3xl animate-float-orb-slower" style={{ animationDelay: '-15s' }} />
          {/* Radial vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.04)_0%,_transparent_70%)]" />
          {/* Pulsing central orb */}
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full bg-brand-500 blur-3xl animate-breathe-orb" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-brand-400 text-sm font-display font-semibold uppercase tracking-widest mb-6">
            For writers who mean business
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-[1.08]">
            You write.<br />We distribute.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Focus on what you do best&nbsp;&mdash; writing. SubPoster reads your articles and turns them into ready-to-publish posts for X, Threads, and LinkedIn. Scheduled automatically.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="w-full sm:w-auto text-center px-8 py-3.5 text-base font-semibold text-white bg-brand-500 hover:bg-brand-600 rounded-xl transition-colors shadow-lg shadow-brand-500/20">
              Get Started Free
            </Link>
            <a href="#how-it-works" className="w-full sm:w-auto text-center px-8 py-3.5 text-base font-semibold text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors">
              See How It Works
            </a>
          </div>
        </div>

        {/* Product mockup card */}
        <AnimateIn className="relative z-10 mt-20 w-full max-w-3xl">
          <div className="bg-gray-900/80 border border-gray-800/60 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-6 items-start">
              {/* Blog post card */}
              <div className="bg-gray-800/60 border border-gray-700/40 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-xs text-gray-500 font-medium">Blog Article</span>
                </div>
                <h3 className="text-sm font-display font-semibold text-white mb-2">Why Every Startup Needs a Writing Habit</h3>
                <p className="text-xs text-gray-500 leading-relaxed">Writing clarifies thinking. The best founders write weekly, sharing insights that attract talent, customers, and investors&hellip;</p>
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex items-center justify-center self-center">
                <div className="flex items-center gap-1 text-brand-500">
                  <div className="w-8 h-px bg-brand-500/40" />
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
              {/* Mobile arrow */}
              <div className="flex sm:hidden items-center justify-center">
                <svg className="w-4 h-4 text-brand-500 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </div>

              {/* Generated posts */}
              <div className="space-y-3">
                {[
                  { platform: 'X', text: 'Every great startup has a writing habit. Here\'s why writing weekly is the best growth hack nobody talks about \u2192', color: 'text-white' },
                  { platform: 'LinkedIn', text: 'The best founders I know write weekly. Not for vanity metrics \u2014 for clarity of thought.', color: 'text-blue-400' },
                ].map(({ platform, text, color }) => (
                  <div key={platform} className="bg-gray-800/60 border border-gray-700/40 rounded-xl p-4">
                    <span className={`text-[11px] font-semibold ${color} uppercase tracking-wider`}>{platform}</span>
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimateIn>
      </section>

      {/* ── Features ── */}
      <section className="py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <AnimateIn className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">Everything you need to grow your reach</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">From article to social post in seconds. No more copy-pasting between platforms.</p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: featureIcons.creative, title: 'Stay Creative', desc: 'Keep writing. We handle the rest \u2014 transforming your articles into platform-native social posts.' },
              { icon: featureIcons.platforms, title: 'Every Platform, One Click', desc: 'Publish to X, Threads, and LinkedIn simultaneously. No copy-pasting, no reformatting.' },
              { icon: featureIcons.rss, title: 'Any Blog, Instantly', desc: 'Connect Substack, Medium, or any RSS feed. Your new articles are ready to distribute the moment they\u2019re published.' },
              { icon: featureIcons.schedule, title: 'Schedule & Forget', desc: 'Queue posts for optimal times. Your content works for you around the clock, automatically.' },
            ].map(({ icon, title, desc }, i) => (
              <AnimateIn key={title} className="group" style={{ animationDelay: `${i * 100}ms` } as React.CSSProperties}>
                <div className="h-full bg-gray-900/80 border border-gray-800/60 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30">
                  <div className="text-brand-500 mb-4">{icon}</div>
                  <h3 className="text-base font-display font-semibold text-white mb-2">{title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-24 sm:py-32 px-4 sm:px-6 bg-gray-900/30">
        <div className="max-w-4xl mx-auto">
          <AnimateIn className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">How it works</h2>
            <p className="mt-4 text-gray-400">Three steps. Zero friction.</p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
            {/* Dashed connector line — desktop only */}
            <div className="hidden md:block absolute top-6 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] border-t border-dashed border-gray-700" aria-hidden="true" />

            {[
              { step: '1', title: 'Connect your blog', desc: 'Link Substack, Medium, or any RSS feed' },
              { step: '2', title: 'Generate with AI', desc: 'AI reads articles, crafts platform-native posts' },
              { step: '3', title: 'Publish everywhere', desc: 'Review, edit, post to all platforms instantly' },
            ].map(({ step, title, desc }, i) => (
              <AnimateIn key={step} className="relative text-center" style={{ animationDelay: `${i * 150}ms` } as React.CSSProperties}>
                <div className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-500 text-white font-display font-bold text-xl mb-4">
                  {step}
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-400">{desc}</p>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Platform Logos ── */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {['Substack', 'Medium', 'X', 'Threads', 'LinkedIn'].map((name) => (
            <span key={name} className="text-sm font-medium text-gray-500/70 tracking-wide">{name}</span>
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-gray-950 via-brand-950/15 to-gray-950">
        <AnimateIn className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Write more. Distribute effortlessly.
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Let your words reach every platform, automatically.
          </p>
          <div className="mt-10">
            <Link
              href="/register"
              className="inline-block px-10 py-4 text-base font-semibold text-white bg-brand-500 hover:bg-brand-600 rounded-xl transition-colors shadow-[0_0_60px_-12px_rgba(249,115,22,0.3)]"
            >
              Start for Free
            </Link>
          </div>
        </AnimateIn>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-800/50 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Logo size={22} />
              <span className="text-sm font-display font-semibold text-white">SubPoster</span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/login" className="text-sm text-gray-500 hover:text-white transition-colors">Sign in</Link>
              <Link href="/register" className="text-sm text-gray-500 hover:text-white transition-colors">Get Started</Link>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-gray-600">&copy; {new Date().getFullYear()} SubPoster. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
