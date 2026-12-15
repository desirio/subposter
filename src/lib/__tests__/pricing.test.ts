import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  CURRENCIES,
  PLAN_PRICES,
  currencyForCountry,
  formatPrice,
  maxAnnualSavingPercent,
  monthlyAmount,
  resolveCurrency,
} from '../pricing'
import type { PricingPlan } from '../types'

const PLANS = Object.keys(PLAN_PRICES) as PricingPlan[]

describe('currencyForCountry', () => {
  it('uses pounds for the UK and Crown Dependencies', () => {
    for (const c of ['GB', 'gb', 'IM', 'JE', 'GG']) expect(currencyForCountry(c)).toBe('gbp')
  })

  it('uses euros for eurozone countries', () => {
    for (const c of ['DE', 'FR', 'IE', 'BG', 'HR']) expect(currencyForCountry(c)).toBe('eur')
  })

  it('falls back to US dollars elsewhere or when unknown', () => {
    for (const c of ['US', 'CA', 'CH', 'SE', 'PL', '', null, undefined]) expect(currencyForCountry(c)).toBe('usd')
  })
})

describe('resolveCurrency', () => {
  const ukVisitor = new Headers({ 'x-vercel-ip-country': 'GB' })
  const usVisitor = new Headers({ 'x-vercel-ip-country': 'US' })

  afterEach(() => vi.unstubAllEnvs())

  it('shows everyone pounds while local currencies are off', () => {
    vi.stubEnv('LOCAL_CURRENCIES', '')
    expect(resolveCurrency(usVisitor)).toBe('gbp')
    expect(resolveCurrency(new Headers())).toBe('gbp')
    expect(resolveCurrency(usVisitor, 'usd')).toBe('usd')
  })

  it('follows the visitor country', () => {
    vi.stubEnv('LOCAL_CURRENCIES', 'true')
    expect(resolveCurrency(ukVisitor)).toBe('gbp')
    expect(resolveCurrency(new Headers())).toBe('usd')
  })

  it('lets a valid override win, ignoring invalid ones', () => {
    vi.stubEnv('LOCAL_CURRENCIES', 'true')
    expect(resolveCurrency(ukVisitor, 'EUR')).toBe('eur')
    expect(resolveCurrency(ukVisitor, ['usd'])).toBe('usd')
    expect(resolveCurrency(ukVisitor, 'jpy')).toBe('gbp')
  })
})

describe('formatPrice', () => {
  it('shows pence only when needed', () => {
    expect(formatPrice(1250, 'gbp')).toBe('£12.50')
    expect(formatPrice(2800, 'gbp')).toBe('£28')
    expect(formatPrice(1550, 'usd')).toBe('$15.50')
    expect(formatPrice(9200, 'eur')).toBe('€92')
  })
})

describe('PLAN_PRICES', () => {
  it('has every plan in every currency', () => {
    for (const p of PLANS) for (const c of CURRENCIES) expect(PLAN_PRICES[p][c]).toBeDefined()
  })

  it('keeps the original GBP prices', () => {
    expect(PLANS.map((p) => monthlyAmount(p, 'gbp', 'monthly'))).toEqual([1250, 2800, 8000])
    expect(PLANS.map((p) => monthlyAmount(p, 'gbp', 'annual'))).toEqual([1025, 2240, 6200])
  })

  it('makes annual prices divide evenly into months and cost less than monthly', () => {
    for (const p of PLANS) {
      for (const c of CURRENCIES) {
        const { monthly, annual } = PLAN_PRICES[p][c]
        expect(annual % 12).toBe(0)
        expect(annual).toBeLessThan(monthly * 12)
      }
    }
  })

  it('reports the largest annual saving', () => {
    expect(maxAnnualSavingPercent('gbp')).toBe(22)
  })
})
