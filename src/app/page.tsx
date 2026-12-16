import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { getUserProfile } from '@/lib/supabase/user-profile'
import { getUsageLimits } from '@/lib/usage'
import { resolveCurrency } from '@/lib/pricing'
import LandingPage from '@/components/LandingPage'
import Workspace from '@/components/workspace/Workspace'

export default async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return <LandingPage currency={resolveCurrency(headers(), searchParams.currency)} />

  const profile = await getUserProfile(user.id)
  const limits = getUsageLimits(profile?.selected_plan ?? 'starter')
  return (
    <Workspace
      initialFeedUrl={profile?.substack_url ?? null}
      initialUsage={{ used: profile?.articles_used ?? 0, limit: limits.articlesPerMonth }}
    />
  )
}
