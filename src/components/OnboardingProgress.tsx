const STEPS = ['Account', 'About you', 'Plan', 'Social accounts']

/** "Step 2 of 4" with a bar, shown at the top of each sign-up step. */
export default function OnboardingProgress({ currentStep }: { currentStep: number }) {
  return (
    <div>
      <p className="text-sm text-muted">
        Step {currentStep} of {STEPS.length}: <span className="text-ink">{STEPS[currentStep - 1]}</span>
      </p>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {STEPS.map((s, i) => (
          <span key={s} className={`h-1 flex-1 rounded-full ${i < currentStep ? 'bg-ink/80' : 'bg-raised'}`} />
        ))}
      </div>
    </div>
  )
}
