import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getAuthenticatedUser, unauthorizedResponse } from '@/lib/auth-helpers'
import { getUserProfile } from '@/lib/supabase/user-profile'
import { getStripe } from '@/lib/stripe'
import type { PricingPlan, BillingInterval } from '@/lib/types'
import { BASE_CURRENCY, isCurrency, localCurrenciesEnabled, resolveCurrency, type Currency } from '@/lib/pricing'

export const dynamic = 'force-dynamic'

function getPriceMap(): Record<PricingPlan, Record<BillingInterval, string | undefined>> {
  return {
    starter: {
      monthly: process.env.STRIPE_STARTER_MONTHLY_PRICE_ID,
      annual: process.env.STRIPE_STARTER_ANNUAL_PRICE_ID,
    },
    plus: {
      monthly: process.env.STRIPE_PLUS_MONTHLY_PRICE_ID,
      annual: process.env.STRIPE_PLUS_ANNUAL_PRICE_ID,
    },
    pro: {
      monthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID,
      annual: process.env.STRIPE_PRO_ANNUAL_PRICE_ID,
    },
  }
}

export async function POST(request: Request) {
  const user = await getAuthenticatedUser()
  if (!user) return unauthorizedResponse()

  const body = await request.json()
  const { plan, interval, currency: requestedCurrency } = body as {
    plan: PricingPlan
    interval: BillingInterval
    currency?: string
  }

  if (!['starter', 'plus', 'pro'].includes(plan)) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }
  if (!['monthly', 'annual'].includes(interval)) {
    return NextResponse.json({ error: 'Invalid interval' }, { status: 400 })
  }

  const priceId = getPriceMap()[plan]?.[interval]
  if (!priceId) {
    return NextResponse.json({ error: 'Price not configured' }, { status: 400 })
  }

  try {
    const stripe = getStripe()
    const profile = await getUserProfile(user.id)

    const baseUrl = request.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'https://www.desirio.co.uk'

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${baseUrl}/onboarding/connect?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/onboarding/plan`,
      subscription_data: {
        trial_period_days: 7,
        metadata: { userId: user.id, plan },
      },
      metadata: { userId: user.id, plan },
    }

    // Charge in the currency the plan page showed. A Stripe customer can only ever be
    // billed in one currency, so a returning customer keeps the one they already have.
    // While local currencies are off, everyone pays the GBP base price.
    let currency: Currency = !localCurrenciesEnabled()
      ? BASE_CURRENCY
      : isCurrency(requestedCurrency)
        ? requestedCurrency
        : resolveCurrency(request.headers)

    if (profile?.stripe_customer_id) {
      sessionParams.customer = profile.stripe_customer_id
      const customer = await stripe.customers.retrieve(profile.stripe_customer_id)
      if (!customer.deleted && isCurrency(customer.currency)) currency = customer.currency
    } else {
      sessionParams.customer_email = user.email
      sessionParams.customer_creation = 'always'
    }

    let session: Stripe.Checkout.Session
    try {
      session = await stripe.checkout.sessions.create({ ...sessionParams, currency })
    } catch (err) {
      // The price has no option for this currency yet (see scripts/stripe-sync-currencies.ts).
      // Fall back to the price's base currency rather than blocking the signup;
      // Stripe Checkout shows the real amount before the customer pays.
      if (!(err instanceof Stripe.errors.StripeInvalidRequestError)) throw err
      console.warn(`Checkout in ${currency} failed, retrying in base currency:`, err.message)
      session = await stripe.checkout.sessions.create(sessionParams)
    }

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('Stripe checkout error:', err)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
