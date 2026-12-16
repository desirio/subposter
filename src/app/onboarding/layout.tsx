import type { Metadata } from 'next'
import { Logo } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Get started · SubPoster',
}

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden">
      <div aria-hidden="true" className="landing-hero-glow" />
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center px-4 sm:px-6">
        <Logo href="/onboarding/profile" />
      </header>
      <main className="flex flex-1 justify-center px-4 pb-16 pt-8 sm:pt-14">{children}</main>
    </div>
  )
}
