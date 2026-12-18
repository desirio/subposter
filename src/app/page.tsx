import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { getUserProfile } from '@/lib/supabase/user-profile'
import { getUsageLimits } from '@/lib/usage'
import { resolveCurrency } from '@/lib/pricing'
import LandingPage from '@/components/LandingPage'
import Workspace from '@/components/workspace/Workspace'

const JSONLD_ORG = {
  '@type': 'Organization',
  name: 'Desirio',
  url: 'https://www.desirio.co.uk',
  logo: 'https://www.desirio.co.uk/logo.png',
}

const JSONLD_APP = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Desirio',
  url: 'https://www.desirio.co.uk',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Desirio reads your Substack, Medium or RSS feed and generates drafts for X, Threads and LinkedIn. Edit them, then publish or schedule.',
  provider: JSONLD_ORG,
  offers: [
    {
      '@type': 'Offer',
      name: 'Starter',
      price: '12.50',
      priceCurrency: 'GBP',
      priceValidUntil: `${new Date().getFullYear() + 1}-01-01`,
      url: 'https://www.desirio.co.uk/#pricing',
    },
    {
      '@type': 'Offer',
      name: 'Plus',
      price: '28.00',
      priceCurrency: 'GBP',
      priceValidUntil: `${new Date().getFullYear() + 1}-01-01`,
      url: 'https://www.desirio.co.uk/#pricing',
    },
    {
      '@type': 'Offer',
      name: 'Pro',
      price: '80.00',
      priceCurrency: 'GBP',
      priceValidUntil: `${new Date().getFullYear() + 1}-01-01`,
      url: 'https://www.desirio.co.uk/#pricing',
    },
  ],
}

export default async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD_APP) }}
        />
        <LandingPage currency={resolveCurrency(headers(), searchParams.currency)} />
      </>
    )
  }

  const profile = await getUserProfile(user.id)
  const limits = getUsageLimits(profile?.selected_plan ?? 'starter')
  return (
    <Workspace
      initialFeedUrl={profile?.substack_url ?? null}
      initialUsage={{ used: profile?.articles_used ?? 0, limit: limits.articlesPerMonth }}
    />
  )
}
