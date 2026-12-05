import { createClient } from '@/lib/supabase/server'
import Dashboard from '@/components/Dashboard'
import LandingPage from '@/components/LandingPage'

export default async function Home() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return <LandingPage />
  return <Dashboard />
}
