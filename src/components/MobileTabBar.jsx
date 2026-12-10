import { BarChart3, Dumbbell, House } from 'lucide-react'

const tabs = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'exercises', label: 'Exercises', icon: Dumbbell },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
]

export default function MobileTabBar({ active, onHome, onExercises, onProgress }) {
  const actions = { home: onHome, exercises: onExercises, progress: onProgress }

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-border bg-card/95 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-xl sm:hidden"
    >
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = active === id
        return (
          <button
            aria-current={isActive ? 'page' : undefined}
            className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-2xl text-base font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lime ${isActive ? 'text-lime' : 'text-muted hover:text-text'}`}
            key={id}
            onClick={actions[id]}
            type="button"
          >
            <span className="grid size-8 place-items-center rounded-xl">
              <Icon aria-hidden="true" className={isActive ? 'fill-lime' : ''} size={21} strokeWidth={2.2} />
            </span>
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
