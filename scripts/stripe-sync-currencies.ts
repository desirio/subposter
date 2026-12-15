/**
 * Checks the six Stripe plan prices against src/lib/pricing.ts and, with --apply,
 * adds the USD and EUR amounts to each price as Stripe `currency_options`.
 *
 *   npx tsx --env-file=.env.local scripts/stripe-sync-currencies.ts           # check only
 *   npx tsx --env-file=.env.local scripts/stripe-sync-currencies.ts --apply   # update Stripe
 *
 * Needs STRIPE_SECRET_KEY and the STRIPE_*_PRICE_ID variables. Use a test-mode key first.
 */
import type Stripe from 'stripe'
import { getStripe } from '../src/lib/stripe'
import { BASE_CURRENCY, CURRENCIES, PLAN_PRICES, formatPrice } from '../src/lib/pricing'
import type { BillingInterval, PricingPlan } from '../src/lib/types'

const apply = process.argv.includes('--apply')

const PRICE_ENV: Record<PricingPlan, Record<BillingInterval, string>> = {
  starter: { monthly: 'STRIPE_STARTER_MONTHLY_PRICE_ID', annual: 'STRIPE_STARTER_ANNUAL_PRICE_ID' },
  plus: { monthly: 'STRIPE_PLUS_MONTHLY_PRICE_ID', annual: 'STRIPE_PLUS_ANNUAL_PRICE_ID' },
  pro: { monthly: 'STRIPE_PRO_MONTHLY_PRICE_ID', annual: 'STRIPE_PRO_ANNUAL_PRICE_ID' },
}
const STRIPE_INTERVAL: Record<BillingInterval, string> = { monthly: 'month', annual: 'year' }

async function main() {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error('STRIPE_SECRET_KEY is not set')
  const stripe = getStripe()
  console.log(`Stripe ${process.env.STRIPE_SECRET_KEY.startsWith('sk_live') ? 'LIVE' : 'test'} mode, ${apply ? 'applying changes' : 'check only'}\n`)

  let problems = 0
  for (const plan of Object.keys(PRICE_ENV) as PricingPlan[]) {
    for (const interval of ['monthly', 'annual'] as BillingInterval[]) {
      const envName = PRICE_ENV[plan][interval]
      const id = process.env[envName]
      const label = `${plan} ${interval}`
      if (!id) {
        console.log(`✗ ${label}: ${envName} is not set`)
        problems++
        continue
      }

      const price = await stripe.prices.retrieve(id, { expand: ['currency_options'] })
      const expected = PLAN_PRICES[plan]
      const issues: string[] = []

      if (price.currency !== BASE_CURRENCY) issues.push(`base currency is ${price.currency}, expected ${BASE_CURRENCY}`)
      if (price.recurring?.interval !== STRIPE_INTERVAL[interval]) {
        issues.push(`bills every ${price.recurring?.interval ?? 'one-off'}, expected ${STRIPE_INTERVAL[interval]}`)
      }

      const missing: Record<string, Stripe.PriceUpdateParams.CurrencyOptions> = {}
      for (const currency of CURRENCIES) {
        const want = expected[currency][interval]
        const have = currency === price.currency ? price.unit_amount : price.currency_options?.[currency]?.unit_amount
        if (have === want) continue
        if (currency === price.currency) {
          issues.push(`${currency} amount is ${have === null || have === undefined ? 'unset' : formatPrice(have, currency)}, expected ${formatPrice(want, currency)} (change this in Stripe by creating a new price)`)
          continue
        }
        issues.push(`${currency} is ${have === undefined || have === null ? 'missing' : formatPrice(have, currency)}, expected ${formatPrice(want, currency)}`)
        missing[currency] = {
          unit_amount: want,
          ...(price.tax_behavior && price.tax_behavior !== 'unspecified' ? { tax_behavior: price.tax_behavior } : {}),
        }
      }

      if (issues.length === 0) {
        console.log(`✓ ${label} (${id})`)
        continue
      }
      problems += issues.length
      console.log(`✗ ${label} (${id})\n    ${issues.join('\n    ')}`)

      if (apply && Object.keys(missing).length > 0) {
        await stripe.prices.update(id, { currency_options: missing })
        console.log(`    → added ${Object.keys(missing).join(', ')}`)
        problems -= Object.keys(missing).length
      }
    }
  }

  console.log(problems === 0 ? '\nAll prices match src/lib/pricing.ts.' : `\n${problems} problem(s) left.${apply ? '' : ' Run with --apply to add the missing currencies.'}`)
  process.exitCode = problems === 0 ? 0 : 1
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
