import type { PricingPlan } from '@/lib/types'
import { formatPrice, monthlyAmount, PLAN_PRICES, type Currency } from '@/lib/pricing'
import { PLAN_NAMES, planLimitLines } from '@/lib/plans'

export default function PricingCard({
  plan,
  currency,
  isAnnual,
  onSelect,
  loading,
  chosen,
}: {
  plan: PricingPlan
  currency: Currency
  isAnnual: boolean
  onSelect: (plan: PricingPlan) => void
  loading: boolean
  chosen: boolean
}) {
  const perMonth = formatPrice(monthlyAmount(plan, currency, isAnnual ? 'annual' : 'monthly'), currency)
  const yearly = formatPrice(PLAN_PRICES[plan][currency].annual, currency)

  return (
    <div className="flex flex-col rounded-2xl border border-rule bg-panel p-6">
      <h2 className="text-lg font-semibold">{PLAN_NAMES[plan]}</h2>
      <p className="mt-3">
        <span className="serif text-5xl font-medium">{perMonth}</span>
        <span className="ml-1 text-[15px] text-muted">a month</span>
      </p>
      <p className="mt-1 text-sm text-muted">{isAnnual ? `${yearly} billed once a year` : 'Billed monthly'}</p>
      <ul className="mt-6 flex-1 space-y-2 text-[15px]">
        {planLimitLines(plan).map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <button type="button" onClick={() => onSelect(plan)} disabled={loading} className="btn btn-primary mt-8 w-full">
        {chosen ? 'Opening checkout…' : `Choose ${PLAN_NAMES[plan]}`}
      </button>
    </div>
  )
}
