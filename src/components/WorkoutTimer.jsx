import { ArrowRight, CirclePause, CirclePlay, ImageOff, Video, X } from 'lucide-react'
import Button from './Button.jsx'
import Card from './Card.jsx'
import Pill from './Pill.jsx'

export default function WorkoutTimer({
  exercise,
  nextExercise,
  phase,
  exerciseNumber,
  exerciseCount,
  setNumber,
  setCount,
  remainingLabel,
  progress,
  paused,
  phaseFlash,
  onQuit,
  onPause,
  onSkip,
}) {
  const isRest = phase === 'rest'
  const displayExercise = isRest && nextExercise ? nextExercise : exercise
  const ringColor = isRest ? 'var(--color-rest)' : 'var(--color-lime)'
  const ringCircumference = 2 * Math.PI * 110
  const safeProgress = Math.max(0, Math.min(100, progress))
  const dashOffset = ringCircumference * (1 - safeProgress / 100)
  const [countdownMinutes, countdownRemainder] = remainingLabel.split(':').map(Number)
  const countdownSeconds = (countdownMinutes * 60) + countdownRemainder
  const pulseCountdown = !paused && countdownSeconds > 0 && countdownSeconds <= 5
  const cometRotation = safeProgress * 3.6

  return (
    <main className={`phase-screen min-h-svh bg-bg px-5 pb-8 sm:px-8 ${isRest ? 'phase-screen-rest' : 'phase-screen-exercise'}`}>
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between border-b border-border py-4 sm:py-5">
        <Button aria-label="Quit workout" className="size-12 shrink-0 px-0" onClick={onQuit} variant="secondary">
          <X aria-hidden="true" size={21} />
        </Button>
        <p className="text-lg font-semibold text-text">Exercise {exerciseNumber} of {exerciseCount}</p>
        <span className="size-12" aria-hidden="true" />
      </header>

      <section className="mx-auto max-w-4xl pt-5 sm:pt-7">
        <div className={`rounded-2xl px-4 py-3 text-center text-base font-bold uppercase tracking-[0.18em] ${isRest ? 'bg-rest text-bg' : 'bg-lime text-bg'} ${phaseFlash ? 'animate-phase-banner' : ''}`}>
          {isRest ? 'Rest' : 'Exercise'}
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-2 sm:gap-8">
          <Card className="order-1 overflow-hidden border-border bg-card sm:order-2">
            <div className="aspect-video bg-bg">
              {displayExercise?.signVideoUrl ? (
                <video autoPlay className="size-full object-cover" loop muted playsInline preload="metadata" src={displayExercise.signVideoUrl} />
              ) : (
                <div aria-label="Sign-language video coming soon" className="grid size-full place-items-center bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-lime)_12%,transparent),transparent_68%)]" role="img">
                  <span className="flex flex-col items-center gap-2 text-center text-base text-muted">
                    {isRest ? <ImageOff aria-hidden="true" className="text-lime" size={25} /> : <Video aria-hidden="true" className="text-lime" size={25} />}
                    Sign-language video coming soon
                  </span>
                </div>
              )}
            </div>
            <p className="border-t border-border px-4 py-3 text-base leading-6 text-muted">
              {displayExercise?.signCaption || `${displayExercise?.name ?? 'Movement'} sign-language guide`}
            </p>
          </Card>

          <div className="order-2 flex flex-col items-center text-center sm:order-1">
            <div className="mb-4 flex min-h-10 items-center justify-center gap-2">
              {setCount > 1
                ? <Pill tone={isRest ? 'rest' : 'lime'}>Set {setNumber} of {setCount}</Pill>
                : <Pill tone={isRest ? 'rest' : 'lime'}>Set 1 of 1</Pill>}
            </div>
            <div
              aria-label={`${remainingLabel} remaining`}
              className="relative grid aspect-square w-full max-w-[min(78vw,340px)] place-items-center"
              role="timer"
            >
              <svg aria-hidden="true" className="size-full -rotate-90 overflow-visible" fill="none" viewBox="0 0 260 260">
                <defs>
                  <linearGradient id="timer-ring-gradient" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-lime)" />
                    <stop offset="100%" stopColor="var(--color-rest)" />
                  </linearGradient>
                </defs>
                <circle cx="130" cy="130" r="110" stroke="var(--color-border)" strokeWidth="16" />
                <circle
                  className={`timer-ring-glow ${pulseCountdown ? 'is-intense' : ''}`}
                  cx="130"
                  cy="130"
                  r="110"
                  stroke="url(#timer-ring-gradient)"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  strokeOpacity={pulseCountdown ? 0.9 : 0.55}
                  strokeWidth={pulseCountdown ? 30 : 24}
                  style={{ filter: 'drop-shadow(0 0 9px color-mix(in srgb, var(--color-lime) 45%, transparent))' }}
                />
                <circle
                  cx="130"
                  cy="130"
                  r="110"
                  className="timer-ring-progress"
                  stroke="url(#timer-ring-gradient)"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  strokeWidth="16"
                  style={{ filter: 'drop-shadow(0 0 8px color-mix(in srgb, var(--color-lime) 38%, transparent))' }}
                />
                <g className="timer-comet-orbit" style={{ transform: `rotate(${cometRotation}deg)` }}>
                  <circle cx="240" cy="130" r="6" fill="url(#timer-ring-gradient)" />
                </g>
              </svg>
              {phaseFlash && <span aria-hidden="true" className="timer-shockwave absolute inset-[7%] z-[1] rounded-full" />}
              <div className="absolute inset-0 grid place-items-center rounded-full">
                <span key={pulseCountdown ? remainingLabel : 'countdown'} className={`relative z-[2] ${pulseCountdown ? 'animate-countdown-pulse' : ''} text-[clamp(4rem,17vw,7rem)] font-semibold tabular-nums leading-none tracking-[-0.06em] ${isRest ? 'text-rest' : 'text-text'}`}>
                  {remainingLabel}
                </span>
              </div>
            </div>
            <h1 className="mt-4 text-2xl font-semibold text-text sm:text-3xl">
              {isRest ? 'Rest and reset' : exercise.name}
            </h1>
          </div>
        </div>

        <Card className="mx-auto mt-5 max-w-2xl p-4 sm:p-5">
          {isRest ? (
            <p className="text-center text-lg leading-7 text-text">
              Take a comfortable breath. Next up: <span className="font-semibold">{nextExercise?.name ?? 'cooldown'}</span>.
            </p>
          ) : (
            <ol className="space-y-2 text-lg leading-7 text-text/90">
              {exercise.instructions.map((instruction, index) => (
                <li className="flex gap-3" key={`${exercise.id}-${index}`}>
                  <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-lime/70" />
                  <span>{instruction}</span>
                </li>
              ))}
            </ol>
          )}
        </Card>

        <div className="mx-auto mt-5 flex max-w-2xl gap-3">
          <Button className="min-h-14 flex-1 px-4" onClick={onPause} variant="secondary">
            <span aria-hidden="true" className="relative grid size-5 shrink-0 place-items-center">
              <CirclePause className={`absolute motion-safe:transition-opacity motion-safe:duration-150 ${paused ? 'opacity-0' : 'opacity-100'}`} size={19} />
              <CirclePlay className={`absolute motion-safe:transition-opacity motion-safe:duration-150 ${paused ? 'opacity-100' : 'opacity-0'}`} size={19} />
            </span>
            {paused ? 'Resume' : 'Pause'}
          </Button>
          <Button className="min-h-14 flex-1 px-4" onClick={onSkip}>
            Skip <ArrowRight aria-hidden="true" size={19} />
          </Button>
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-6 text-muted">Stop if you feel pain. Move only within a comfortable range.</p>
      </section>
    </main>
  )
}
