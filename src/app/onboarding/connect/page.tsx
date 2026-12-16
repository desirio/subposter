'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import OnboardingProgress from '@/components/OnboardingProgress'
import { Notice, PlatformIcon } from '@/components/ui'
import { PLATFORMS, PLATFORM_INFO, toConnections, type Connections, type Platform } from '@/lib/platforms'

const WHAT_IT_POSTS: Record<Platform, string> = {
  x: 'Single posts and threads',
  threads: 'Single posts and threads',
  linkedin: 'Single posts',
}

export default function OnboardingConnectPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [connections, setConnections] = useState<Connections | null>(null)
  const [completing, setCompleting] = useState(false)
  const [error, setError] = useState('')
  const connected = searchParams.get('connected')

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/connections')
      const data = await res.json()
      setConnections(toConnections(data.connections ?? []))
    } catch {
      setConnections({ x: false, threads: false, linkedin: false })
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function finish() {
    setError('')
    setCompleting(true)
    try {
      const res = await fetch('/api/onboarding/complete', { method: 'POST' })
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Setup couldn’t be finished.')
      router.push('/')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Setup couldn’t be finished.')
      setCompleting(false)
    }
  }

  const anyConnected = connections ? PLATFORMS.some((p) => connections[p] !== false) : false

  return (
    <div className="w-full max-w-md">
      <OnboardingProgress currentStep={4} />
      <h1 className="serif mt-8 text-4xl font-medium tracking-[-0.01em]">Connect where you post</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        SubPoster only posts when you publish or schedule a draft. You can connect accounts later in Settings.
      </p>

      {connected && connected in PLATFORM_INFO && (
        <div className="mt-6">
          <Notice tone="good">{PLATFORM_INFO[connected as Platform].name} is connected.</Notice>
        </div>
      )}

      <ul className="mt-6 divide-y divide-rule rounded-2xl border border-rule">
        {PLATFORMS.map((p) => {
          const c = connections?.[p]
          const isConnected = c !== undefined && c !== false
          return (
            <li key={p} className="flex items-center gap-4 px-4 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule-strong">
                <PlatformIcon platform={p} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold">{PLATFORM_INFO[p].name}</p>
                <p className="truncate text-sm text-muted">{isConnected ? (c ? `Connected as @${c}` : 'Connected') : WHAT_IT_POSTS[p]}</p>
              </div>
              {connections !== null &&
                (isConnected ? (
                  <span className="text-sm text-good">Connected</span>
                ) : (
                  <a href={PLATFORM_INFO[p].connectUrl} className="btn btn-sm btn-secondary">
                    Connect
                  </a>
                ))}
            </li>
          )
        })}
      </ul>

      {error && <p role="alert" className="mt-4 text-sm text-bad">{error}</p>}

      <button type="button" onClick={finish} disabled={completing} className="btn btn-primary mt-8 w-full">
        {completing ? 'Opening SubPoster…' : anyConnected ? 'Start writing' : 'Skip for now'}
      </button>
    </div>
  )
}
