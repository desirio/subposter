import { headers } from 'next/headers'
import { resolveCurrency } from '@/lib/pricing'
import PlanPicker from './PlanPicker'

export default function OnboardingPlanPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  return <PlanPicker currency={resolveCurrency(headers(), searchParams.currency)} />
}
