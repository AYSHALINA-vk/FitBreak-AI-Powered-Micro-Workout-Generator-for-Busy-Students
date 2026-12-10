import { ArrowRight, Check, Timer, Zap } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

const highlights = [
  'Sign-language instructions',
  'Visual timer, no sound needed',
  'Track your completed workouts',
]

function StudyStretchIllustration() {
  return (
    <div aria-label="Student taking a stretch break at a study desk" className="relative mx-auto aspect-[1.12] w-full max-w-[390px]" role="img">
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-lime/[0.08] blur-3xl" />
      <svg aria-hidden="true" className="relative size-full drop-shadow-[0_24px_38px_color-mix(in_srgb,var(--color-lime)_10%,transparent)]" fill="none" viewBox="0 0 400 360">
        <path d="M43 222c34-84 97-127 169-115 65 11 104 88 159 69" stroke="var(--color-lime)" strokeLinecap="round" strokeOpacity=".55" strokeWidth="3" />
        <path d="M35 206c39-73 92-110 158-103M291 119c29 20 45 50 57 85" stroke="var(--color-muted)" strokeLinecap="round" strokeOpacity=".45" strokeWidth="2" />
        <path d="M92 271v-62c0-22 18-40 40-40h18v104m91-104h17c22 0 40 18 40 40v62" stroke="var(--color-border)" strokeLinecap="round" strokeWidth="13" />
        <path d="M149 143c0-25 19-45 43-45s43 20 43 45v82h-86v-82Z" fill="var(--color-lime)" />
        <path d="M162 104c-10-35-10-61-2-79 8-18 23-27 37-25 18 3 25 21 20 43l-11 48" fill="var(--color-warn)" stroke="var(--color-border)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
        <path d="M177 84c2 8 8 13 16 15m13-1c8-4 13-10 15-18" stroke="var(--color-border)" strokeLinecap="round" strokeWidth="4" />
        <path d="M161 48c-6-24 4-43 23-48 21-6 38 7 41 28-11-2-19-7-24-14-7 11-20 20-40 24v10Z" fill="var(--color-border)" />
        <path d="m156 118-31-55-23-31m91 60 20-63 14-20" stroke="var(--color-warn)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="17" />
        <path d="m101 32-8-17m8 17 1-20m-1 20 14-12m94 2 7-17m-7 17-1-20m1 20-13-13" stroke="var(--color-warn)" strokeLinecap="round" strokeWidth="7" />
        <path d="m174 122 17 18 17-18" stroke="var(--color-bg)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".45" strokeWidth="4" />
        <path d="M35 260h330l-22 66H57l-22-66Z" fill="var(--color-text)" stroke="var(--color-border)" strokeLinejoin="round" strokeWidth="5" />
        <path d="M55 259h119l-10-62c-1-7-7-12-14-12H75c-8 0-14 7-13 15l-7 59Z" fill="var(--color-muted)" stroke="var(--color-border)" strokeLinejoin="round" strokeWidth="5" />
        <path d="M69 198h86l8 48H63l6-48Z" fill="var(--color-card)" />
        <circle cx="111" cy="222" r="5" fill="var(--color-lime)" />
        <path d="M180 287h76l-7-28h-61l-8 28Z" fill="var(--color-card)" stroke="var(--color-border)" strokeWidth="4" />
        <path d="M184 282h68m-60-13h52m-47-5 4 22m13-22 2 22m13-22 1 22" stroke="var(--color-muted)" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M274 249h53l-8 12h-53l8-12Z" fill="var(--color-lime)" stroke="var(--color-border)" strokeLinejoin="round" strokeWidth="4" />
        <path d="M270 264h57l-8 12h-57l8-12Zm-4 15h57l-8 12h-57l8-12Z" fill="var(--color-muted)" stroke="var(--color-border)" strokeLinejoin="round" strokeWidth="4" />
        <path d="m54 145 3 10m-8-5 10 1m277-43 3 10m-8-5 10 1" stroke="var(--color-lime)" strokeLinecap="round" strokeWidth="4" />
      </svg>
    </div>
  )
}

function Brand() {
  return (
    <div className="flex items-center justify-center gap-3" aria-label="BreakFit">
      <span className="relative grid size-12 place-items-center text-lime">
        <Timer aria-hidden="true" size={42} strokeWidth={2.2} />
        <Zap aria-hidden="true" className="absolute left-[17px] top-[16px] fill-lime text-bg" size={14} strokeWidth={2.5} />
      </span>
      <span className="text-3xl font-bold tracking-tight text-text">BreakFit</span>
    </div>
  )
}

export default function Home({ onStart }) {
  return (
    <main className="min-h-svh overflow-hidden bg-bg px-5 pb-8 sm:px-8">
      <div className="mx-auto flex min-h-svh w-full max-w-[520px] flex-col">
        <header className="pt-7 sm:pt-9">
          <Brand />
        </header>

        <section aria-labelledby="home-title" className="flex flex-1 flex-col items-center justify-center pb-2 pt-3 text-center">
          <StudyStretchIllustration />

          <h1 className="mt-1 text-5xl font-bold leading-[1.02] tracking-[-0.055em] text-text sm:text-6xl" id="home-title">
            Small breaks.<br />Better health.
          </h1>
          <h2 className="mt-5 text-xl font-semibold leading-7 text-text sm:text-2xl">
            Personalised micro-workout routines for busy students.
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-7 text-muted">
            Turn study breaks into quick health boosts. Choose 5, 10, or 15 minutes tailored to your space.
          </p>

          <Card className="mt-6 w-full p-5 text-left sm:p-6">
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

          <Button className="mt-5 min-h-16 w-full px-7 text-xl" onClick={onStart}>
            Start Now <ArrowRight aria-hidden="true" size={21} />
          </Button>

          <details className="mt-4 text-base text-muted">
            <summary className="cursor-pointer font-medium underline decoration-border underline-offset-4 hover:text-lime focus-visible:outline-lime">
              How we verify sign content
            </summary>
            <p className="mx-auto mt-3 max-w-md leading-6">
              Sign-language instructions should be reviewed by Deaf and fluent signers for clarity and regional accuracy.
            </p>
          </details>
        </section>
      </div>
    </main>
  )
}
