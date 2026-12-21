import { NextRequest, NextResponse } from 'next/server'
import { getPostsDueForPublishing } from '@/lib/supabase/scheduled-posts'
import { postSingleTweet, postThread } from '@/lib/twitter'
import { postSingleThreadsPost, postThreadsThread } from '@/lib/threads'
import { postToLinkedIn } from '@/lib/linkedin'
import { createAdminClient } from '@/lib/supabase/admin'
import { getValidXToken, getValidLinkedInToken, getValidThreadsToken } from '@/lib/token-refresh'

export async function GET(request: NextRequest) {
  // Verify cron secret (header or query param)
  const authHeader = request.headers.get('authorization')
  const { searchParams } = new URL(request.url)
  const querySecret = searchParams.get('secret')
  const cronSecret = process.env.CRON_SECRET

  if (!cronSecret) {
    return NextResponse.json({ error: 'CRON_SECRET not configured' }, { status: 500 })
  }

  const isAuthed = authHeader === `Bearer ${cronSecret}` || querySecret === cronSecret
  if (!isAuthed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const posts = await getPostsDueForPublishing()
    const supabase = createAdminClient()
    let published = 0
    let failed = 0

    // Mark all due posts as 'publishing' to prevent duplicate processing
    // if another cron run overlaps
    if (posts.length > 0) {
      await supabase
        .from('scheduled_posts')
        .update({ status: 'publishing', updated_at: new Date().toISOString() })
        .in('id', posts.map((p) => p.id))
    }

    for (const post of posts) {
      try {
        const tweets = post.content.tweets
        let result: { success: boolean; error?: string; tweetId?: string; threadId?: string; postId?: string }

        switch (post.platform) {
          case 'x': {
            const accessToken = await getValidXToken(post.user_id)
            if (!accessToken) {
              result = { success: false, error: 'X not connected or token expired' }
              break
            }
            result = post.format === 'thread'
              ? await postThread(tweets, { accessToken })
              : await postSingleTweet(tweets[0], { accessToken })
            break
          }
          case 'threads': {
            const tokens = await getValidThreadsToken(post.user_id)
            if (!tokens) {
              result = { success: false, error: 'Threads not connected or token expired' }
              break
            }
            result = post.format === 'thread'
              ? await postThreadsThread(tweets, { accessToken: tokens.accessToken, userId: tokens.userId })
              : await postSingleThreadsPost(tweets[0], { accessToken: tokens.accessToken, userId: tokens.userId })
            break
          }
          case 'linkedin': {
            const tokens = await getValidLinkedInToken(post.user_id)
            if (!tokens) {
              result = { success: false, error: 'LinkedIn not connected or token expired' }
              break
            }
            result = await postToLinkedIn(tweets[0], { accessToken: tokens.accessToken, personUrn: tokens.personUrn })
            break
          }
          default:
            result = { success: false, error: `Unknown platform: ${post.platform}` }
        }

        if (result.success) {
          await supabase
            .from('scheduled_posts')
            .update({
              status: 'posted',
              posted_at: new Date().toISOString(),
              platform_post_id: result.tweetId ?? result.threadId ?? result.postId ?? null,
              updated_at: new Date().toISOString(),
            })
            .eq('id', post.id)
          published++
        } else {
          await supabase
            .from('scheduled_posts')
            .update({
              status: 'failed',
              error_message: result.error ?? 'Unknown error',
              updated_at: new Date().toISOString(),
            })
            .eq('id', post.id)
          failed++
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        await supabase
          .from('scheduled_posts')
          .update({
            status: 'failed',
            error_message: message,
            updated_at: new Date().toISOString(),
          })
          .eq('id', post.id)
        failed++
      }
    }

    return NextResponse.json({ processed: posts.length, published, failed })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Cron job failed'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
