import type { Metadata } from 'next'
import { Logo } from '@/components/ui'

export const metadata: Metadata = {
  title: 'SubPoster',
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden">
      <div aria-hidden="true" className="landing-hero-glow" />
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center px-4 sm:px-6">
        <Logo />
      </header>
      <main className="flex flex-1 items-start justify-center px-4 pb-16 pt-8 sm:pt-16">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  )
}
