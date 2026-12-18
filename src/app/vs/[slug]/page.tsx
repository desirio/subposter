import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { comparisons, getComparison } from '@/lib/comparisons'

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getComparison(params.slug)
  if (!c) return {}
  return {
    title: `Desirio vs ${c.name} — ${c.tagline}`,
    description: c.snippet,
    alternates: { canonical: `/vs/${c.slug}` },
  }
}

export default function ComparisonPage({ params }: { params: { slug: string } }) {
  const c = getComparison(params.slug)
  if (!c) notFound()

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/vs" className="text-sm text-muted hover:text-ink">&larr; All comparisons</Link>

      <h1 className="serif mt-6 text-4xl font-medium leading-tight">
        Desirio vs {c.name} — {c.tagline}
      </h1>
      <p className="mt-4 text-[17px] leading-relaxed text-muted">{c.snippet}</p>

      <div className="mt-12 space-y-12">
        {/* What Desirio does */}
        <section>
          <h2 className="serif mb-3 text-2xl font-medium">What Desirio does</h2>
          <p className="text-[15px] leading-relaxed text-muted">
            Desirio is a social media drafting tool that reads your Substack, Medium or RSS feed and
            uses AI to generate platform-specific posts for X, Threads and LinkedIn. You edit them,
            then publish or schedule.
          </p>
        </section>

        {/* What competitor does */}
        <section>
          <h2 className="serif mb-3 text-2xl font-medium">What {c.name} does</h2>
          <p className="text-[15px] leading-relaxed text-muted">{c.whatTheyDo}</p>
        </section>

        {/* Feature comparison */}
        <section>
          <h2 className="serif mb-4 text-2xl font-medium">Feature comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-[15px]">
              <thead>
                <tr className="border-b border-rule text-left">
                  <th className="pb-3 pr-4 font-semibold">Feature</th>
                  <th className="pb-3 pr-4 font-semibold">Desirio</th>
                  <th className="pb-3 font-semibold">{c.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {c.features.map((f) => (
                  <tr key={f.feature}>
                    <td className="py-3 pr-4 font-medium">{f.feature}</td>
                    <td className="py-3 pr-4 text-muted">{f.desirio}</td>
                    <td className="py-3 text-muted">{f.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing comparison */}
        <section>
          <h2 className="serif mb-4 text-2xl font-medium">Pricing comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-[15px]">
              <thead>
                <tr className="border-b border-rule text-left">
                  <th className="pb-3 pr-4 font-semibold">Tier</th>
                  <th className="pb-3 pr-4 font-semibold">Desirio</th>
                  <th className="pb-3 font-semibold">{c.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {c.pricing.map((p) => (
                  <tr key={p.tier}>
                    <td className="py-3 pr-4 font-medium">{p.tier}</td>
                    <td className="py-3 pr-4 text-muted">{p.desirio}</td>
                    <td className="py-3 text-muted">{p.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Who should choose Desirio */}
        <section>
          <h2 className="serif mb-3 text-2xl font-medium">Who should choose Desirio</h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted">
            {c.chooseDesirio.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        {/* Who should choose competitor */}
        <section>
          <h2 className="serif mb-3 text-2xl font-medium">Who should choose {c.name}</h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted">
            {c.chooseCompetitor.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="rounded-xl border border-rule bg-panel p-6 text-center">
          <h2 className="serif text-xl font-medium">Try Desirio free for 7 days</h2>
          <p className="mt-2 text-[15px] text-muted">
            Connect your newsletter feed and get AI-generated social media drafts in minutes.
          </p>
          <Link
            href="/register"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-bg transition-colors hover:bg-white"
          >
            Try it now
          </Link>
        </section>
      </div>
    </main>
  )
}
