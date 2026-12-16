'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const supabase = createClient()
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    })

    if (resetError) {
      setError(resetError.message)
      setLoading(false)
      return
    }

    setSent(true)
    setLoading(false)
  }

  if (sent) {
    return (
      <div>
        <h1 className="serif text-4xl font-medium tracking-[-0.01em]">Check your email</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          If there’s an account for {email}, we’ve sent it a link to choose a new password. The link works once.
        </p>
        <Link href="/login" className="btn btn-secondary mt-6">
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="serif text-4xl font-medium tracking-[-0.01em]">Reset your password</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">Enter your email and we’ll send you a link to choose a new one.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="field" />
        </div>
        {error && <p role="alert" className="text-sm text-bad">{error}</p>}
        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? 'Sending…' : 'Send reset link'}
        </button>
      </form>

      <p className="mt-6 text-[15px] text-muted">
        Remembered it?{' '}
        <Link href="/login" className="text-ink underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  )
}
