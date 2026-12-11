import { useMemo } from 'react'
import { ArrowRight, BarChart3, CalendarDays, Clock3, Heart, Trophy } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import TiltCard from '../components/TiltCard.jsx'
import { formatHistoryDate, getProgressStats } from '../lib/progressStats.js'

const formatActiveMinutes = (seconds) => `${(seconds / 60).toFixed(seconds % 60 === 0 ? 0 : 1)}`
const formatDuration = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

function MetricCard({ icon: Icon, label, value, detail }) {
  return (
    <TiltCard className="h-full">
    <Card className="h-full p-5 sm:p-6">
      <span className="grid size-10 place-items-center rounded-2xl border border-lime/15 bg-lime/[0.07] text-lime">
        <Icon aria-hidden="true" size={18} />
      </span>
      <p className="mt-5 text-base font-medium text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-text">{value}</p>
      <p className="mt-1 text-base text-muted">{detail}</p>
    </Card>
    </TiltCard>
  )
}

function WeeklyActivity({ days }) {
  const maxSeconds = Math.max(60, ...days.map((day) => day.activeSeconds))
  const weeklyMinutes = days.reduce((sum, day) => sum + day.activeSeconds, 0)

  return (
    <Card as="section" className="p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-text">Weekly activity</h2>
          <p className="mt-1 text-base text-muted">Active minutes this week</p>
        </div>
          <p className="text-lg font-semibold tabular-nums text-lime">{formatActiveMinutes(weeklyMinutes)} min</p>
      </div>
      <div aria-label="Active minutes for each day this week" className="mt-6 grid grid-cols-7 gap-2 sm:gap-4" role="img">
        {days.map((day, index) => {
          const minutes = day.activeSeconds / 60
          const height = minutes === 0 ? 5 : Math.max(12, (day.activeSeconds / maxSeconds) * 100)
          return (
            <div className="flex min-w-0 flex-col items-center gap-2" key={day.dateKey}>
              <span className="h-5 text-sm tabular-nums text-muted">
                {minutes > 0 ? Math.round(minutes) : ''}
              </span>
              <div className="flex h-24 w-full items-end justify-center rounded-xl bg-card/40 p-1.5 sm:h-32">
                <div
                  className={`animate-bar-grow animate-stagger-60 w-full max-w-8 rounded-lg ${minutes > 0 ? 'bg-lime shadow-lime/15' : 'bg-border'}`}
                  style={{ height: `${height}%`, '--stagger': index }}
                />
              </div>
              <span className="text-sm font-medium text-muted">{day.label}</span>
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
          <h2 className="text-lg font-semibold text-text">Workout history</h2>
          <p className="mt-1 text-base text-muted">Your recent completed workouts</p>
        </div>
        <CalendarDays aria-hidden="true" className="text-muted" size={19} />
      </div>

      {history.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border px-5 py-8 text-center">
          <CalendarDays aria-hidden="true" className="mx-auto text-muted" size={23} />
          <p className="mt-3 text-lg font-semibold text-text">No workouts saved yet</p>
          <p className="mt-1 text-lg text-muted">Finish a routine and it will show up here.</p>
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-border">
          {history.slice(0, 10).map((record) => (
            <li className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0" key={record.sessionId}>
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold capitalize text-text">{record.title}</p>
                <p className="mt-1 text-base text-muted">{formatHistoryDate(record.completedDate)} · {record.exerciseCount} movements</p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold tabular-nums text-text">{formatDuration(record.totalSeconds)}</p>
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
    <main className="min-h-svh bg-bg px-5 pb-28 sm:px-8 sm:pb-16">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-text">Break<span className="text-lime">Fit</span></span>
        <Button className="px-4 sm:px-5" onClick={onNewWorkout}>
          New break <ArrowRight aria-hidden="true" size={15} />
        </Button>
      </header>

      <section className="mx-auto max-w-6xl pt-5 sm:pt-10">
        <p className="text-base font-semibold uppercase tracking-[0.18em] text-lime">Your progress</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-text sm:text-4xl">Every break counts.</h1>
        <p className="mt-3 text-lg text-muted">A look at the movement you’ve made time for.</p>

        {storageWarning && (
          <Card className="mt-6 border-warn/30 bg-warn/[0.06] p-4 text-lg leading-7 text-text/90" role="status">
            {storageWarning}
          </Card>
        )}

        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <MetricCard detail="Completed routines" icon={Trophy} label="Total workouts" value={stats.totalWorkouts} />
          <MetricCard detail="Movement and cooldown" icon={Clock3} label="Active minutes" value={`${formatActiveMinutes(stats.activeSeconds)} min`} />
          <MetricCard detail="Most selected goal" icon={Heart} label="Favourite goal" value={stats.favoriteGoal || '—'} />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <WeeklyActivity days={stats.weeklyActivity} />
          <WorkoutHistory history={history} />
        </div>

        {history.length === 0 && (
          <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-border bg-card/50 px-5 py-7 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-lime/10 text-lime"><BarChart3 aria-hidden="true" size={18} /></span>
              <p className="max-w-lg text-lg leading-7 text-muted">Your weekly chart and favourite goal will fill in as you complete workouts.</p>
            </div>
            <Button className="min-h-12 px-4 text-xs" onClick={onNewWorkout}>Start a break</Button>
          </div>
        )}
      </section>
    </main>
  )
}
