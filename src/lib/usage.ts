import type { PricingPlan, UsageLimits } from './types'
import { PLAN_LIMITS } from './plans'
import { getUserProfile } from './supabase/user-profile'
import { createClient } from './supabase/server'

export function getUsageLimits(plan: PricingPlan): UsageLimits {
  return PLAN_LIMITS[plan] ?? PLAN_LIMITS.starter
}

export interface UsageCheckResult {
  allowed: boolean
  used: number
  limit: number
  plan: PricingPlan
}

export async function checkArticleLimit(userId: string): Promise<UsageCheckResult> {
  const profile = await getUserProfile(userId)
  if (!profile) {
    return { allowed: false, used: 0, limit: 0, plan: 'starter' }
  }

  const limits = getUsageLimits(profile.selected_plan)
  // `?? 0`: a missing counter (usage migration not applied) must not lock everyone out.
  const used = profile.articles_used ?? 0
  return {
    allowed: used < limits.articlesPerMonth,
    used,
    limit: limits.articlesPerMonth,
    plan: profile.selected_plan,
  }
}

export async function checkChatLimit(userId: string): Promise<UsageCheckResult> {
  const profile = await getUserProfile(userId)
  if (!profile) {
    return { allowed: false, used: 0, limit: 0, plan: 'starter' }
  }

  const limits = getUsageLimits(profile.selected_plan)
  const used = profile.chat_messages_used ?? 0
  // -1 means unlimited
  if (limits.chatMessagesPerMonth === -1) {
    return {
      allowed: true,
      used,
      limit: -1,
      plan: profile.selected_plan,
    }
  }

  return {
    allowed: used < limits.chatMessagesPerMonth,
    used,
    limit: limits.chatMessagesPerMonth,
    plan: profile.selected_plan,
  }
}

export async function incrementArticleUsage(userId: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.rpc('increment_articles_used', { user_id: userId })
  if (error) {
    // Fallback to manual increment if RPC not available
    const profile = await getUserProfile(userId)
    if (!profile) return
    await supabase
      .from('user_profiles')
      .update({ articles_used: profile.articles_used + 1 })
      .eq('id', userId)
  }
}

export async function incrementChatUsage(userId: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.rpc('increment_chat_messages_used', { user_id: userId })
  if (error) {
    // Fallback to manual increment if RPC not available
    const profile = await getUserProfile(userId)
    if (!profile) return
    await supabase
      .from('user_profiles')
      .update({ chat_messages_used: profile.chat_messages_used + 1 })
      .eq('id', userId)
  }
}
