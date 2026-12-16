import { NextResponse } from 'next/server'
import { getAuthenticatedUser, unauthorizedResponse } from '@/lib/auth-helpers'
import { updateUserProfile } from '@/lib/supabase/user-profile'

/** Updates the signed-in user's name and feed address from Settings or the workspace. */
export async function PATCH(request: Request) {
  const user = await getAuthenticatedUser()
  if (!user) return unauthorizedResponse()

  const body = await request.json().catch(() => ({}))
  const updates: { display_name?: string | null; substack_url?: string | null } = {}

  if ('display_name' in body) {
    updates.display_name = typeof body.display_name === 'string' && body.display_name.trim() ? body.display_name.trim().slice(0, 100) : null
  }
  if ('substack_url' in body) {
    const url = typeof body.substack_url === 'string' ? body.substack_url.trim() : ''
    if (url && !/^https?:\/\/\S+$/i.test(url)) {
      return NextResponse.json({ error: 'Enter a web address starting with https://' }, { status: 400 })
    }
    updates.substack_url = url || null
  }
  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: 'Nothing to update' }, { status: 400 })
  }

  try {
    const profile = await updateUserProfile(user.id, updates)
    return NextResponse.json({ profile: { display_name: profile.display_name, substack_url: profile.substack_url } })
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Failed to save' }, { status: 500 })
  }
}
