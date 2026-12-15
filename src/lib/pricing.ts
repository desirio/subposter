import type { BillingInterval, PricingPlan } from './types'

/**
 * Single source of truth for plan prices.
 *
 * Each plan/interval is one Stripe Price whose base currency is GBP, with USD and EUR
 * added as Stripe `currency_options`. Amounts are in minor units (pence/cents), exactly
 * as Stripe stores `unit_amount`: monthly prices per month, annual prices per year.
 * `scripts/stripe-sync-currencies.ts` checks Stripe against this table and can update it.
 */
export type Currency = 'gbp' | 'usd' | 'eur'

export const CURRENCIES: Currency[] = ['gbp', 'usd', 'eur']
export const BASE_CURRENCY: Currency = 'gbp'
export const DEFAULT_CURRENCY: Currency = 'usd'

export const PLAN_PRICES: Record<PricingPlan, Record<Currency, Record<BillingInterval, number>>> = {
  starter: {
    gbp: { monthly: 1250, annual: 12300 },
    usd: { monthly: 1550, annual: 15300 },
    eur: { monthly: 1450, annual: 14100 },
  },
  plus: {
    gbp: { monthly: 2800, annual: 26880 },
    usd: { monthly: 3500, annual: 33600 },
    eur: { monthly: 3200, annual: 30900 },
  },
  pro: {
    gbp: { monthly: 8000, annual: 74400 },
    usd: { monthly: 10000, annual: 93000 },
    eur: { monthly: 9200, annual: 85800 },
  },
}

export const CURRENCY_NAMES: Record<Currency, string> = {
  gbp: 'British pounds',
  usd: 'US dollars',
  eur: 'euros',
}

const GBP_COUNTRIES = new Set(['GB', 'IM', 'JE', 'GG'])

// Eurozone members (Bulgaria joined on 1 January 2026) plus countries that use the euro.
const EUR_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'IE', 'IT', 'LT', 'LU',
  'LV', 'MT', 'NL', 'PT', 'SI', 'SK',
  'AD', 'MC', 'SM', 'VA', 'ME', 'XK',
])

export function isCurrency(value: unknown): value is Currency {
  return typeof value === 'string' && (CURRENCIES as string[]).includes(value)
}

export function currencyForCountry(country: string | null | undefined): Currency {
  const code = country?.toUpperCase()
  if (!code) return DEFAULT_CURRENCY
  if (GBP_COUNTRIES.has(code)) return 'gbp'
  if (EUR_COUNTRIES.has(code)) return 'eur'
  return DEFAULT_CURRENCY
}

/**
 * Local currencies stay off until the Stripe prices have their USD and EUR options
 * (run scripts/stripe-sync-currencies.ts --apply), then set LOCAL_CURRENCIES=true.
 * While off, everyone sees and pays the GBP base price.
 */
export function localCurrenciesEnabled(): boolean {
  return process.env.LOCAL_CURRENCIES === 'true'
}

/**
 * The currency to show a visitor. `override` (e.g. a `?currency=eur` query parameter)
 * wins when valid, so any currency can be previewed; otherwise the country Vercel
 * detected from their IP decides, or GBP while local currencies are off.
 */
export function resolveCurrency(headers: Headers, override?: string | string[] | null): Currency {
  const wanted = (Array.isArray(override) ? override[0] : override)?.toLowerCase()
  if (isCurrency(wanted)) return wanted
  if (!localCurrenciesEnabled()) return BASE_CURRENCY
  return currencyForCountry(headers.get('x-vercel-ip-country'))
}

/** Formats minor units, dropping ".00" for whole amounts: 2800 → "£28", 1250 → "£12.50". */
export function formatPrice(minor: number, currency: Currency): string {
  const whole = minor % 100 === 0
  // Locale per currency so symbols read naturally: "$15.50" (not "US$15.50"), "£12.50", "€14.50".
  const locale = { gbp: 'en-GB', usd: 'en-US', eur: 'en-IE' }[currency]
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(minor / 100)
}

/** What a plan costs per month in a currency, for monthly or annual billing. */
export function monthlyAmount(plan: PricingPlan, currency: Currency, interval: BillingInterval): number {
  const price = PLAN_PRICES[plan][currency]
  return interval === 'annual' ? Math.round(price.annual / 12) : price.monthly
}

/** The largest annual discount across plans, as a whole percentage (rounded down). */
export function maxAnnualSavingPercent(currency: Currency): number {
  const plans = Object.keys(PLAN_PRICES) as PricingPlan[]
  return Math.max(
    ...plans.map((p) => {
      const { monthly, annual } = PLAN_PRICES[p][currency]
      return Math.floor((1 - annual / (monthly * 12)) * 100)
    }),
  )
}
