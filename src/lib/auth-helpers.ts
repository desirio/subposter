import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { getDecryptedTokens, DecryptedTokens } from '@/lib/supabase/social-tokens'

/**
 * Get the authenticated user. Tries the middleware-forwarded header first
 * (saves ~700ms Supabase round-trip), falls back to a full Supabase auth call.
 */
export async function getAuthenticatedUser() {
  // Fast path: middleware already authenticated and forwarded the user ID
  const headersList = await headers()
  const middlewareUserId = headersList.get('x-user-id')
  if (middlewareUserId) {
    return {
      id: middlewareUserId,
      email: headersList.get('x-user-email') || undefined,
    }
  }

  // Fallback: full Supabase auth call (for routes not covered by middleware)
  const supabase = createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) return null
  return user
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}

export function notConnectedResponse(platform: string) {
  return NextResponse.json(
    { success: false, error: `${platform} is not connected or its access has expired. Go to Settings to reconnect.` },
    { status: 403 }
  )
}

export async function getUserPlatformTokens(
  userId: string,
  platform: 'x' | 'threads' | 'linkedin'
): Promise<DecryptedTokens | null> {
  return getDecryptedTokens(userId, platform)
}
