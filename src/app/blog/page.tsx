import type { Metadata } from 'next'
import Link from 'next/link'
import { posts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Guides and strategies for repurposing your newsletter and blog content into social media posts for X, Threads and LinkedIn.',
  alternates: { canonical: '/blog' },
}

const clusters = [
  { id: 'repurposing' as const, title: 'Content Repurposing for Writers' },
  { id: 'ai-tools' as const, title: 'AI Social Media Tools' },
]

export default function BlogIndex() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/" className="text-sm text-muted hover:text-ink">&larr; Back</Link>

      <h1 className="serif mt-6 text-4xl font-medium">Blog</h1>
      <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-muted">
        Guides and strategies for turning your newsletter into social media posts.
      </p>

      {clusters.map((cluster) => {
        const clusterPosts = posts.filter((p) => p.cluster === cluster.id)
        const pillar = clusterPosts.find((p) => p.pillar)
        const others = clusterPosts.filter((p) => !p.pillar)

        return (
          <section key={cluster.id} className="mt-12">
            <h2 className="serif text-2xl font-medium">{cluster.title}</h2>

            {pillar && (
              <Link
                href={`/blog/${pillar.slug}`}
                className="mt-4 block rounded-xl border border-rule bg-panel p-5 transition-colors hover:border-rule-strong"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">Guide</span>
                <h3 className="mt-1 text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{pillar.description}</p>
              </Link>
            )}

            <div className="mt-4 divide-y divide-rule">
              {others.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block py-4 transition-colors hover:text-ink"
                >
                  <h3 className="font-semibold">{post.title}</h3>
                  <p className="mt-1 text-[15px] text-muted">{post.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </main>
  )
}
