'use client'

import Link from 'next/link'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="serif text-4xl font-medium">This page didn’t load</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">Something went wrong on our side. Try again, and if it keeps happening, go back to the start.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={reset} className="btn btn-primary">
            Try again
          </button>
          <Link href="/" className="btn btn-secondary">
            Go to the start
          </Link>
        </div>
      </div>
    </main>
  )
}
