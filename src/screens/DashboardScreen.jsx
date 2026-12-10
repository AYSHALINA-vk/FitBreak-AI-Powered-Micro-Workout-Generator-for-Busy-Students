import { useMemo } from 'react'
import { ArrowRight, BarChart3, CalendarDays, Clock3, Flame, Heart, Trophy } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { formatHistoryDate, getProgressStats } from '../lib/progressStats.js'

const formatActiveMinutes = (seconds) => `${(seconds / 60).toFixed(seconds % 60 === 0 ? 0 : 1)}`
const formatDuration = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

function MetricCard({ icon: Icon, label, value, detail }) {
  return (
    <Card className="p-5 sm:p-6">
      <span className="grid size-10 place-items-center rounded-2xl border border-accent/15 bg-accent/[0.07] text-accent">
        <Icon aria-hidden="true" size={18} />
      </span>
      <p className="mt-5 text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-copy">{value}</p>
      <p className="mt-1 text-xs text-muted/80">{detail}</p>
    </Card>
  )
}

function WeeklyActivity({ days }) {
  const maxSeconds = Math.max(60, ...days.map((day) => day.activeSeconds))
  const weeklyMinutes = days.reduce((sum, day) => sum + day.activeSeconds, 0)

  return (
    <Card as="section" className="p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-copy">Weekly activity</h2>
          <p className="mt-1 text-xs text-muted">Active minutes this week</p>
        </div>
        <p className="text-sm font-semibold tabular-nums text-accent">{formatActiveMinutes(weeklyMinutes)} min</p>
      </div>
      <div aria-label="Active minutes for each day this week" className="mt-6 grid grid-cols-7 gap-2 sm:gap-4" role="img">
        {days.map((day) => {
          const minutes = day.activeSeconds / 60
          const height = minutes === 0 ? 5 : Math.max(12, (day.activeSeconds / maxSeconds) * 100)
          return (
            <div className="flex min-w-0 flex-col items-center gap-2" key={day.dateKey}>
              <span className="h-4 text-[10px] tabular-nums text-muted">
                {minutes > 0 ? Math.round(minutes) : ''}
              </span>
              <div className="flex h-24 w-full items-end justify-center rounded-xl bg-white/[0.025] p-1.5 sm:h-32">
                <div
                  className={`w-full max-w-8 rounded-lg ${minutes > 0 ? 'bg-accent shadow-[0_0_18px_rgba(198,255,61,0.14)]' : 'bg-white/10'}`}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-[10px] font-medium text-muted">{day.label}</span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function WorkoutHistory({ history }) {
  return (
    <Card as="section" className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-copy">Workout history</h2>
          <p className="mt-1 text-xs text-muted">Your recent completed breaks</p>
        </div>
        <CalendarDays aria-hidden="true" className="text-muted" size={19} />
      </div>

      {history.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line px-5 py-8 text-center">
          <CalendarDays aria-hidden="true" className="mx-auto text-muted" size={23} />
          <p className="mt-3 text-sm font-semibold text-copy">No workouts saved yet</p>
          <p className="mt-1 text-xs text-muted">Finish a routine and it will show up here.</p>
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-line">
          {history.slice(0, 10).map((record) => (
            <li className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0" key={record.sessionId}>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold capitalize text-copy">{record.title}</p>
                <p className="mt-1 text-xs text-muted">{formatHistoryDate(record.completedDate)} · {record.exerciseCount} movements</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums text-copy">{formatDuration(record.totalSeconds)}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">{record.source === 'gemini' ? 'Gemini' : 'Local'}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default function DashboardScreen({ history, onNewWorkout, storageWarning }) {
  const stats = useMemo(() => getProgressStats(history), [history])

  return (
    <main className="min-h-svh bg-canvas px-5 pb-16 sm:px-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-copy">Fit<span className="text-accent">Break</span></span>
        <Button className="min-h-10 px-4 text-xs sm:min-h-11 sm:px-5" onClick={onNewWorkout}>
          New break <ArrowRight aria-hidden="true" size={15} />
        </Button>
      </header>

      <section className="mx-auto max-w-6xl pt-5 sm:pt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Your progress</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-copy sm:text-4xl">Every break counts.</h1>
        <p className="mt-3 text-sm text-muted">A look at the movement you’ve made time for.</p>

        {storageWarning && (
          <Card className="mt-6 border-amber-200/20 bg-amber-200/[0.04] p-4 text-sm leading-6 text-copy/85" role="status">
            {storageWarning}
          </Card>
        )}

        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard detail="Completed routines" icon={Trophy} label="Total workouts" value={stats.totalWorkouts} />
          <MetricCard detail="Movement and cooldown" icon={Clock3} label="Active minutes" value={`${formatActiveMinutes(stats.activeSeconds)} min`} />
          <MetricCard detail="Consecutive local days" icon={Flame} label="Current streak" value={`${stats.streak} ${stats.streak === 1 ? 'day' : 'days'}`} />
          <MetricCard detail="Most selected goal" icon={Heart} label="Favourite goal" value={stats.favoriteGoal || '—'} />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <WeeklyActivity days={stats.weeklyActivity} />
          <WorkoutHistory history={history} />
        </div>

        {history.length === 0 && (
          <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface/50 px-5 py-7 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent"><BarChart3 aria-hidden="true" size={18} /></span>
              <p className="max-w-lg text-xs leading-5 text-muted">Your weekly chart and favourite goal will fill in as you complete workouts.</p>
            </div>
            <Button className="min-h-10 px-4 text-xs" onClick={onNewWorkout}>Start a break</Button>
          </div>
        )}
      </section>
    </main>
  )
}
