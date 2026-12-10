import { ArrowLeft } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Chip from '../components/Chip.jsx'

const options = [
  { key: 'time', label: 'How much time?', choices: ['5 min', '10 min', '15 min'] },
  { key: 'goal', label: 'Your goal', choices: ['Boost energy', 'Stay active', 'Flexibility', 'Build strength'] },
  { key: 'environment', label: 'Where are you?', choices: ['Study desk', 'Hostel room', 'At home', 'Gym'] },
  { key: 'level', label: 'Experience', choices: ['Beginner', 'Intermediate', 'Advanced'] },
  { key: 'equipment', label: 'Equipment', choices: ['None', 'Available'] },
  { key: 'intensity', label: 'Intensity', choices: ['Low', 'Medium', 'High'] },
]

function Brand() {
  return (
    <span className="text-lg font-bold tracking-tight text-copy">
      Fit<span className="text-accent">Break</span>
    </span>
  )
}

export default function PersonalisationScreen({
  onBack,
  onGenerate,
  onPreferencesChange,
  isGenerating,
  generationError,
  preferences,
}) {
  return (
    <main className="min-h-svh bg-canvas px-5 pb-12 sm:px-8">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between py-6">
        <Brand />
        <Button className="min-h-10 px-4 text-xs" onClick={onBack} variant="ghost">
          <ArrowLeft aria-hidden="true" size={15} /> Back
        </Button>
      </header>

      <section className="mx-auto max-w-5xl pt-7 sm:pt-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Personalisation</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-copy sm:text-5xl">Make this break yours.</h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base">
          Choose what works for today. FitBreak will shape a short routine around your time, goal, and space.
        </p>

        <Card className="mt-8 p-5 sm:mt-10 sm:p-8">
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {options.map(({ key, label, choices }) => (
              <fieldset className="min-w-0" disabled={isGenerating} key={key}>
                <legend className="mb-3 text-sm font-semibold text-copy">{label}</legend>
                <div className="flex flex-wrap gap-2">
                  {choices.map((choice) => (
                    <Chip
                      key={choice}
                      onClick={() => onPreferencesChange((current) => ({ ...current, [key]: choice }))}
                      selected={preferences[key] === choice}
                    >
                      {choice}
                    </Chip>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </Card>
        <p className="mt-5 text-xs leading-5 text-muted">
          &quot;Available&quot; uses a stable chair or desk as the basic equipment option.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button className="min-h-13" disabled={isGenerating} onClick={onGenerate}>
            {isGenerating ? 'Generating with Gemini…' : 'Generate workout'}
          </Button>
          <span className="text-xs text-muted">
            {isGenerating ? 'Checking the routine before it appears.' : 'Generated with Gemini when available; local workouts are ready as backup.'}
          </span>
        </div>
        {generationError && <p className="mt-4 text-sm text-rose-300" role="status">{generationError}</p>}
      </section>
    </main>
  )
}
