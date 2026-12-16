import type { PricingPlan, UsageLimits } from './types'

/**
 * What each plan includes. The limits are enforced in src/lib/usage.ts; the landing page,
 * plan picker and Settings all describe plans from here so they can't drift apart.
 * Every plan posts to one X, one Threads and one LinkedIn account (one connection per platform).
 */
export const PLAN_LIMITS: Record<PricingPlan, UsageLimits> = {
  starter: { articlesPerMonth: 15, chatMessagesPerMonth: 50, socialAccounts: 3, users: 1 },
  plus: { articlesPerMonth: 50, chatMessagesPerMonth: 200, socialAccounts: 3, users: 1 },
  pro: { articlesPerMonth: 200, chatMessagesPerMonth: -1, socialAccounts: 3, users: 1 },
}

export const PLAN_NAMES: Record<PricingPlan, string> = { starter: 'Starter', plus: 'Plus', pro: 'Pro' }

export const PLAN_ORDER: PricingPlan[] = ['starter', 'plus', 'pro']

export function planLimitLines(plan: PricingPlan): string[] {
  const l = PLAN_LIMITS[plan]
  return [
    `${l.articlesPerMonth} articles a month`,
    l.chatMessagesPerMonth < 0 ? 'Unlimited assistant messages' : `${l.chatMessagesPerMonth} assistant messages a month`,
  ]
}

/** Included in every plan. */
export const EVERY_PLAN =
  'Every plan writes drafts for X, Threads and LinkedIn, posts them now or on a schedule, and connects one account on each platform.'
