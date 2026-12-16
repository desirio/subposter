'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import OnboardingProgress from '@/components/OnboardingProgress'

const TOPICS = [
  'Tech and software',
  'Business and finance',
  'Lifestyle and wellness',
  'Science and research',
  'Politics and culture',
  'Creative writing',
  'Education',
  'Something else',
]

export default function OnboardingProfilePage() {
  const router = useRouter()
  const [displayName, setDisplayName] = useState('')
  const [substackUrl, setSubstackUrl] = useState('')
  const [contentFocus, setContentFocus] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/onboarding/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          display_name: displayName || null,
          substack_url: substackUrl || null,
          content_focus: contentFocus || null,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Your details weren’t saved.')
      }
      router.push('/onboarding/plan')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your details weren’t saved.')
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <OnboardingProgress currentStep={2} />
      <h1 className="serif mt-8 text-4xl font-medium tracking-[-0.01em]">Where do you publish?</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        SubPoster lists your latest articles from this address. You can change it later in Settings.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="substackUrl" className="field-label">Feed or publication address</label>
          <input id="substackUrl" type="url" inputMode="url" value={substackUrl} onChange={(e) => setSubstackUrl(e.target.value)} placeholder="https://yourname.substack.com" className="field" />
          <p className="field-hint">Substack, Medium, Ghost, WordPress or any RSS feed.</p>
        </div>
        <div>
          <label htmlFor="displayName" className="field-label">Your name</label>
          <input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} autoComplete="name" className="field" />
        </div>
        <fieldset>
          <legend className="field-label">What do you mostly write about?</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup">
            {TOPICS.map((t) => (
              <button key={t} type="button" role="radio" aria-checked={contentFocus === t} onClick={() => setContentFocus(contentFocus === t ? '' : t)} className="chip">
                {t}
              </button>
            ))}
          </div>
          <p className="field-hint">Helps the assistant suggest ideas. Optional.</p>
        </fieldset>

        {error && <p role="alert" className="text-sm text-bad">{error}</p>}

        <div className="flex flex-col gap-2 pt-2 sm:flex-row-reverse sm:justify-between">
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Saving…' : 'Continue'}
          </button>
          <button type="button" onClick={() => router.push('/onboarding/plan')} className="btn btn-ghost">
            Skip for now
          </button>
        </div>
      </form>
    </div>
  )
}
