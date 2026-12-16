import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserProfile } from '@/lib/supabase/user-profile'
import { getUsageLimits } from '@/lib/usage'
import SettingsView from './SettingsView'

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: { connected?: string; error?: string }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?redirect=/settings')

  const profile = await getUserProfile(user.id)
  const plan = profile?.selected_plan ?? 'starter'
  const limits = getUsageLimits(plan)
  const resetAt = profile?.usage_reset_at
    ? new Date(new Date(profile.usage_reset_at).getTime() + 30 * 24 * 60 * 60 * 1000).toISOString()
    : null

  return (
    <SettingsView
      email={user.email ?? ''}
      displayName={profile?.display_name ?? ''}
      feedUrl={profile?.substack_url ?? ''}
      plan={plan}
      interval={profile?.billing_interval ?? 'monthly'}
      hasBilling={!!profile?.stripe_customer_id}
      usage={{
        articles: { used: profile?.articles_used ?? 0, limit: limits.articlesPerMonth },
        messages: { used: profile?.chat_messages_used ?? 0, limit: limits.chatMessagesPerMonth },
        resetAt,
      }}
      connected={searchParams.connected ?? null}
      connectError={!!searchParams.error}
    />
  )
}
