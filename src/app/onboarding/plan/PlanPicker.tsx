'use client'

import { useState } from 'react'
import OnboardingProgress from '@/components/OnboardingProgress'
import PricingCard from '@/components/PricingCard'
import type { PricingPlan } from '@/lib/types'
import { maxAnnualSavingPercent, type Currency } from '@/lib/pricing'
import { EVERY_PLAN, PLAN_ORDER } from '@/lib/plans'

export default function PlanPicker({ currency }: { currency: Currency }) {
  const [isAnnual, setIsAnnual] = useState(false)
  const [chosen, setChosen] = useState<PricingPlan | null>(null)
  const [error, setError] = useState('')

  async function handleSelectPlan(plan: PricingPlan) {
    setError('')
    setChosen(plan)
    const interval = isAnnual ? 'annual' : 'monthly'
    try {
      const saveRes = await fetch('/api/onboarding/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selected_plan: plan, billing_interval: interval }),
      })
      if (!saveRes.ok) throw new Error((await saveRes.json().catch(() => ({}))).error || 'Your plan wasn’t saved.')

      const checkoutRes = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, interval, currency }),
      })
      const data = await checkoutRes.json().catch(() => ({}))
      if (!checkoutRes.ok || !data.url) throw new Error(data.error || 'Checkout couldn’t be opened.')
      window.location.href = data.url
    } catch (err) {
      const detail = err instanceof Error ? err.message.replace(/\.?$/, '.') : ''
      setError(`Checkout didn’t open. ${detail} Try again, or contact us if it keeps happening.`)
      setChosen(null)
    }
  }

  return (
    <div className="w-full max-w-5xl">
      <div className="mx-auto max-w-md">
        <OnboardingProgress currentStep={3} />
      </div>
      <div className="mt-8 text-center">
        <h1 className="serif text-4xl font-medium tracking-[-0.01em]">Choose a plan</h1>
        <p className="mx-auto mt-2 max-w-lg text-[15px] leading-relaxed text-muted">
          Every plan is free for 7 days and you can cancel any time before you’re charged. Plans differ only in how many articles and assistant messages you get each month.
        </p>
      </div>

      <div role="radiogroup" aria-label="Billing" className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <button type="button" role="radio" aria-checked={!isAnnual} onClick={() => setIsAnnual(false)} className="chip">
          Monthly
        </button>
        <button type="button" role="radio" aria-checked={isAnnual} onClick={() => setIsAnnual(true)} className="chip">
          Annually, save up to {maxAnnualSavingPercent(currency)}%
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-6 text-center text-sm text-bad">
          {error}
        </p>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {PLAN_ORDER.map((plan) => (
          <PricingCard key={plan} plan={plan} currency={currency} isAnnual={isAnnual} onSelect={handleSelectPlan} loading={chosen !== null} chosen={chosen === plan} />
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-xl text-pretty text-center text-sm text-muted">{EVERY_PLAN}</p>
    </div>
  )
}
