import { ArrowRight, Check, Hand } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

const highlights = [
  'Sign-language instructions',
  'Visual timer, no sound needed',
  'Track your completed workouts',
]

function MovementIllustration() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[1.35] w-full max-w-sm">
      <div className="absolute inset-[10%] rounded-full border border-lime/15 shadow-[0_0_80px_color-mix(in_srgb,var(--color-lime)_12%,transparent)]" />
      <svg className="relative h-full w-full drop-shadow-xl" fill="none" viewBox="0 0 360 270">
        <ellipse cx="180" cy="236" fill="var(--color-border)" opacity=".75" rx="111" ry="12" />
        <path d="M146 126 110 91 95 65M214 126l36-35 16-26" stroke="var(--color-muted)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="22" />
        <path d="m95 65-8-18m8 18 4-21m-4 21 16-16m-4 27 21-9M261 65l9-19m-9 19-5-21m5 21-16-16m4 27-21-9" stroke="var(--color-muted)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8" />
        <path d="M134 133c0-16 13-29 29-29h34c16 0 29 13 29 29l14 92H120l14-92Z" fill="var(--color-lime)" />
        <path d="M153 105c7 9 16 14 27 14s20-5 27-14" stroke="var(--color-bg)" strokeLinecap="round" strokeWidth="5" />
        <rect fill="var(--color-muted)" height="63" rx="30" width="62" x="149" y="37" />
        <path d="M150 69c0-31 18-45 37-45 18 0 28 12 29 29-8-1-17-5-22-12-10 12-25 20-44 21v7Z" fill="var(--color-border)" />
        <path d="M165 75h1m28 0h1m-23 12c5 5 12 5 17 0" stroke="var(--color-bg)" strokeLinecap="round" strokeWidth="4" />
        <path d="m156 148-15 44m63-44 15 44" stroke="var(--color-bg)" strokeLinecap="round" strokeWidth="4" opacity=".28" />
      </svg>
    </div>
  )
}

export default function Home({ onStart }) {
  return (
    <main className="min-h-svh bg-bg px-5 pb-28 sm:px-8 sm:pb-12">
      <div className="mx-auto flex min-h-svh w-full max-w-xl flex-col">
        <header className="flex items-center gap-3 py-6 sm:py-8">
          <span className="grid size-11 place-items-center rounded-2xl bg-lime text-bg">
            <Hand aria-hidden="true" size={23} strokeWidth={2.5} />
          </span>
          <span className="text-xl font-bold tracking-tight text-text">Gesture<span className="text-lime">Fit</span></span>
        </header>

        <section aria-labelledby="home-title" className="flex flex-1 flex-col justify-center pb-8 pt-2">
          <MovementIllustration />

          <div className="mt-2 text-center sm:mt-4">
            <h1 className="text-4xl font-bold leading-[1.04] tracking-[-0.055em] text-text sm:text-5xl" id="home-title">
              Every movement deserves to be understood.
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-7 text-muted">
              Exercise instructions in sign language, step by step, with a fully visual timer and no audio required.
            </p>
          </div>

          <Card className="mt-7 p-5 sm:p-6">
            <ul className="space-y-4">
              {highlights.map((highlight) => (
                <li className="flex items-center gap-3 text-lg font-medium leading-6 text-text" key={highlight}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-bg">
                    <Check aria-hidden="true" size={18} strokeWidth={3} />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Button
            className="mt-6 min-h-14 w-full px-7"
            href="/exercises"
            onClick={(event) => {
              event.preventDefault()
              onStart()
            }}
          >
            Start <ArrowRight aria-hidden="true" size={20} />
          </Button>

          <div className="mt-5 text-center">
            <a className="text-base font-medium text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime focus-visible:outline-lime" href="#verification">
              How we verify sign content
            </a>
            <p className="mt-3 text-base leading-6 text-muted" id="verification">
              Sign-language instructions should be reviewed by Deaf and fluent signers for clarity and regional accuracy.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
