import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { resolveCurrency } from '@/lib/pricing'
import Dashboard from '@/components/Dashboard'
import LandingPage from '@/components/LandingPage'

export default async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return <LandingPage currency={resolveCurrency(headers(), searchParams.currency)} />
  return <Dashboard />
}
