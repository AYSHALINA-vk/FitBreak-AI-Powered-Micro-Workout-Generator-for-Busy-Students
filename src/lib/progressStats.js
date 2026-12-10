function localDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function dateFromKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function shiftDate(date, days) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  result.setDate(result.getDate() + days)
  return result
}

function currentStreak(history, today) {
  const activeDays = new Set(history.map((record) => record.completedDate))
  const todayKey = localDateKey(today)
  const yesterdayKey = localDateKey(shiftDate(today, -1))
  let cursor = activeDays.has(todayKey)
    ? today
    : activeDays.has(yesterdayKey)
      ? shiftDate(today, -1)
      : null
  let streak = 0

  while (cursor && activeDays.has(localDateKey(cursor))) {
    streak += 1
    cursor = shiftDate(cursor, -1)
  }

  return streak
}

function favoriteGoal(history) {
  const counts = new Map()
  for (const record of history) {
    const current = counts.get(record.goal) ?? { count: 0, latest: '' }
    counts.set(record.goal, {
      count: current.count + 1,
      latest: record.completedAt > current.latest ? record.completedAt : current.latest,
    })
  }

  return [...counts.entries()]
    .sort((left, right) => right[1].count - left[1].count || right[1].latest.localeCompare(left[1].latest))[0]?.[0] ?? ''
}

export function getProgressStats(history, now = new Date()) {
  const mondayOffset = (now.getDay() + 6) % 7
  const monday = shiftDate(now, -mondayOffset)
  const activityByDate = new Map()
  for (const record of history) {
    const current = activityByDate.get(record.completedDate) ?? { activeSeconds: 0, workouts: 0 }
    activityByDate.set(record.completedDate, {
      activeSeconds: current.activeSeconds + record.activeSeconds,
      workouts: current.workouts + 1,
    })
  }

  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(monday, index)
    const dateKey = localDateKey(date)
    const day = activityByDate.get(dateKey) ?? { activeSeconds: 0, workouts: 0 }
    return {
      dateKey,
      date,
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
      activeSeconds: day.activeSeconds,
      workouts: day.workouts,
    }
  })

  return {
    totalWorkouts: history.length,
    activeSeconds: history.reduce((sum, record) => sum + record.activeSeconds, 0),
    streak: currentStreak(history, now),
    favoriteGoal: favoriteGoal(history),
    weeklyActivity,
  }
}

export function formatHistoryDate(dateKey) {
  return dateFromKey(dateKey).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

