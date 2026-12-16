import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="serif text-4xl font-medium">There’s no page here</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">The link may be old or mistyped.</p>
        <Link href="/" className="btn btn-primary mt-6">
          Go to the start
        </Link>
      </div>
    </main>
  )
}
