import { ArrowUpRight, Dumbbell, ImageOff } from 'lucide-react'
import Card from './Card.jsx'
import Pill from './Pill.jsx'

function Thumbnail({ exercise }) {
  if (exercise.thumbnailUrl) {
    return (
      <img
        alt=""
        className="size-full object-cover"
        src={exercise.thumbnailUrl}
      />
    )
  }

  return (
    <div className="grid size-full place-items-center bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-lime)_12%,transparent),transparent_68%)] text-lime">
      <div className="flex flex-col items-center gap-2 text-sm text-muted">
        <ImageOff aria-hidden="true" className="text-lime" size={25} />
        <span>Exercise image coming soon</span>
      </div>
    </div>
  )
}

export default function ExerciseCard({ exercise, doneToday = false, onSelect }) {
  const formatTool = (tool) => tool.replace(/\b\w/g, (letter) => letter.toUpperCase())
  return (
    <Card as="article" className="group overflow-hidden transition-colors hover:border-lime/40">
      <button
        aria-label={`View ${exercise.name}`}
        className="grid min-h-40 w-full grid-cols-[112px_minmax(0,1fr)] gap-4 p-4 text-left focus-visible:outline-3 focus-visible:outline-offset-[-4px] focus-visible:outline-lime sm:min-h-44 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6 sm:p-5"
        onClick={() => onSelect(exercise)}
        type="button"
      >
        <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-bg sm:aspect-[4/3]">
          <Thumbnail exercise={exercise} />
        </div>
        <span className="flex min-w-0 flex-col justify-center">
          <span className="flex items-start justify-between gap-2">
            <span className="text-xl font-semibold leading-tight text-text sm:text-2xl">{exercise.name}</span>
            {doneToday && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-sm font-semibold text-success">
                <Dumbbell aria-hidden="true" size={14} /> Done
              </span>
            )}
          </span>
          <span className="mt-3 flex flex-wrap gap-2">
            <Pill className="min-h-9 px-3 text-sm">{exercise.durationSeconds} sec</Pill>
            <Pill className="min-h-9 px-3 text-sm">{exercise.sets} sets</Pill>
            <Pill className="min-h-9 px-3 text-sm">{exercise.displayLevel}</Pill>
          </span>
          <span className="mt-2 flex flex-wrap gap-2">
            {(exercise.equipment?.length ? exercise.equipment : ['No equipment']).map((tool) => <Pill className="min-h-9 px-3 text-sm" key={tool}>{tool === 'No equipment' ? tool : formatTool(tool)}</Pill>)}
          </span>
          <span className="mt-3 inline-flex items-center gap-1 text-base font-semibold text-lime">
            View instructions <ArrowUpRight aria-hidden="true" size={16} />
          </span>
        </span>
      </button>
    </Card>
  )
}
