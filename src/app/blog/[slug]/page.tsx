import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { posts, getPost } from '@/lib/blog'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
  }
}

/** Convert markdown-ish content to simple HTML. Handles headings, paragraphs, bold, links and lists. */
function renderContent(content: string) {
  const blocks: React.ReactNode[] = []
  const lines = content.split('\n')
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i]

    // Blank line — skip
    if (line.trim() === '') {
      i++
      continue
    }

    // Heading
    if (line.startsWith('## ')) {
      blocks.push(
        <h2 key={key++} className="serif mb-3 mt-10 text-xl font-medium text-ink">
          {line.slice(3)}
        </h2>,
      )
      i++
      continue
    }

    // Unordered list
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items: string[] = []
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
        items.push(lines[i].slice(2))
        i++
      }
      blocks.push(
        <ul key={key++} className="list-disc space-y-1 pl-5">
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
          ))}
        </ul>,
      )
      continue
    }

    // Blockquote
    if (line.startsWith('> ')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2))
        i++
      }
      blocks.push(
        <blockquote
          key={key++}
          className="border-l-2 border-rule-strong pl-4 text-muted italic"
          dangerouslySetInnerHTML={{ __html: quoteLines.map(inlineFormat).join('<br/>') }}
        />,
      )
      continue
    }

    // Regular paragraph
    blocks.push(
      <p key={key++} dangerouslySetInnerHTML={{ __html: inlineFormat(line) }} />,
    )
    i++
  }

  return blocks
}

/** Format inline markdown: **bold**, [links](/path) */
function inlineFormat(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-ink font-semibold">$1</strong>')
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" class="underline hover:text-ink">$1</a>',
    )
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: 'Desirio', url: 'https://www.desirio.co.uk' },
    publisher: { '@type': 'Organization', name: 'Desirio', url: 'https://www.desirio.co.uk' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <Link href="/blog" className="text-sm text-muted hover:text-ink">&larr; All posts</Link>

        <h1 className="serif mt-6 text-4xl font-medium leading-tight">{post.title}</h1>
        <p className="mt-2 text-sm text-muted">{post.date}</p>

        <div className="mt-10 space-y-4 text-[15px] leading-relaxed text-muted">
          {renderContent(post.content)}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-xl border border-rule bg-panel p-6 text-center">
          <h2 className="serif text-xl font-medium text-ink">Try Desirio free for 7 days</h2>
          <p className="mt-2 text-[15px] text-muted">
            Connect your newsletter feed and get AI-generated social media drafts in minutes.
          </p>
          <Link
            href="/register"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-bg transition-colors hover:bg-white"
          >
            Try it now
          </Link>
        </div>
      </main>
    </>
  )
}
