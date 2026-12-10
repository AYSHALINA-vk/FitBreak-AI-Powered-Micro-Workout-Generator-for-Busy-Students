import { ArrowLeft, ImageOff, Play, Video } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Pill from '../components/Pill.jsx'

function MediaFallback({ label, icon: Icon }) {
  return (
    <div aria-label={label} className="grid h-full w-full place-items-center bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-lime)_13%,transparent),transparent_64%)]" role="img">
      <span className="flex flex-col items-center gap-3 text-center text-base text-muted">
        <span className="grid size-14 place-items-center rounded-2xl border border-border bg-card text-lime">
          <Icon aria-hidden="true" size={25} />
        </span>
        {label}
      </span>
    </div>
  )
}

export default function ExerciseDetail({ exercise, onBack, onStart }) {
  if (!exercise) return null

  return (
    <main className="min-h-svh bg-bg px-5 pb-48 sm:px-8 sm:pb-36">
      <header className="mx-auto flex w-full max-w-4xl items-center gap-4 py-6">
        <Button aria-label="Back to exercises" className="size-12 shrink-0 px-0" onClick={onBack} variant="secondary">
          <ArrowLeft aria-hidden="true" size={20} />
        </Button>
        <h1 className="min-w-0 flex-1 truncate text-2xl font-semibold tracking-tight text-text sm:text-3xl">{exercise.name}</h1>
      </header>

      <section className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="aspect-video">
            {exercise.signVideoUrl ? (
              <video className="size-full object-cover" controls playsInline preload="metadata" src={exercise.signVideoUrl} />
            ) : (
              <MediaFallback icon={Video} label="Sign-language video coming soon" />
            )}
          </div>
          <div className="flex items-center gap-3 border-t border-border px-4 py-3 sm:px-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-lime/10 text-lime"><Play aria-hidden="true" size={17} /></span>
            <p className="text-lg font-medium text-text">{exercise.signCaption || `${exercise.name} in sign language`}</p>
          </div>
        </div>

        {!exercise.verified && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-warn/35 bg-warn/[0.08] p-4 text-warn" role="status">
            <span aria-hidden="true" className="mt-0.5 font-bold">!</span>
            <p className="text-base leading-6 font-medium">Sign video pending verification by an ISL signer</p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          <Pill>{exercise.durationSeconds} sec</Pill>
          <Pill>{exercise.sets} sets</Pill>
          <Pill>{exercise.displayLevel}</Pill>
          {exercise.equipmentLabel && <Pill>{exercise.equipmentLabel}</Pill>}
        </div>

        <section aria-labelledby="steps-heading" className="mt-8">
          <h2 className="text-xl font-semibold text-text" id="steps-heading">How to do it</h2>
          <ol className="mt-4 space-y-3">
            {exercise.instructions.map((instruction, index) => {
              const image = exercise.stepImages?.[index]
              return (
                <li key={`${exercise.id}-step-${index}`}>
                  <Card className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4 p-3 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5 sm:p-4">
                    <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-bg sm:aspect-[4/3]">
                      {image
                        ? <img alt="" className="size-full object-cover" src={image} />
                        : <MediaFallback icon={ImageOff} label={`Step ${index + 1} illustration unavailable`} />}
                    </div>
                    <span className="flex items-start gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime text-bg text-base font-bold">{index + 1}</span>
                      <span className="pt-1 text-lg leading-7 text-text">{instruction}</span>
                    </span>
                  </Card>
                </li>
              )
            })}
          </ol>
        </section>

        <Card className="mt-5 border-warn/30 bg-warn/[0.06] p-4">
          <p className="text-base leading-6 text-text">Move within a comfortable range and stop if you feel pain.</p>
        </Card>
      </section>

      <div className="fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 border-t border-border bg-bg/95 px-5 py-3 backdrop-blur-xl sm:bottom-0 sm:px-8 sm:py-4">
        <div className="mx-auto max-w-4xl">
          <Button className="min-h-14 w-full text-xl" onClick={() => onStart(exercise)}>
            <Play aria-hidden="true" fill="currentColor" size={18} /> Start workout
          </Button>
        </div>
      </div>
    </main>
  )
}
