'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Notice } from '@/components/ui'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') ?? '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const supabase = createClient()
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })

    if (authError) {
      setError(authError.message === 'Invalid login credentials' ? 'That email and password don’t match an account.' : authError.message)
      setLoading(false)
      return
    }

    router.push(redirect)
    router.refresh()
  }

  return (
    <div>
      <h1 className="serif text-4xl font-medium tracking-[-0.01em]">Sign in</h1>
      <p className="mt-2 text-[15px] text-muted">
        New to SubPoster?{' '}
        <Link href="/register" className="text-ink underline underline-offset-4">
          Create an account
        </Link>
      </p>

      <div className="mt-6 space-y-3">
        {searchParams.get('error') && <Notice tone="bad">Sign-in didn’t complete. Try again.</Notice>}
        {searchParams.get('registered') && (
          <Notice tone="good">Account created. Open the confirmation link we emailed you, then sign in here.</Notice>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="field" />
        </div>
        <div>
          <div className="mb-1.5 flex items-baseline justify-between">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <Link href="/forgot-password" className="text-sm text-muted hover:text-ink">
              Forgot password?
            </Link>
          </div>
          <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="field" />
        </div>

        {error && <p role="alert" className="text-sm text-bad">{error}</p>}

        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}
