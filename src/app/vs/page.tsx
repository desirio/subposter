import type { Metadata } from 'next'
import Link from 'next/link'
import { comparisons } from '@/lib/comparisons'

export const metadata: Metadata = {
  title: 'Desirio Alternatives & Comparisons',
  description:
    'Compare Desirio with other social media tools like Eden, Typefully, Buffer, Hypefury and Hootsuite. Find the best tool for turning your newsletter into social media posts.',
  alternates: { canonical: '/vs' },
}

export default function AlternativesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/" className="text-sm text-muted hover:text-ink">&larr; Back</Link>

      <h1 className="serif mt-6 text-4xl font-medium">Alternatives & Comparisons</h1>
      <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-muted">
        See how Desirio compares with other social media tools. We are honest about what each tool
        does well — the right choice depends on your workflow.
      </p>

      <div className="mt-10 divide-y divide-rule">
        {comparisons.map((c) => (
          <Link
            key={c.slug}
            href={`/vs/${c.slug}`}
            className="block py-6 transition-colors hover:text-ink"
          >
            <h2 className="text-lg font-semibold">
              Desirio vs {c.name}
            </h2>
            <p className="mt-1 text-[15px] leading-relaxed text-muted">{c.snippet.slice(0, 160)}...</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
