const STORAGE_KEY = 'fitbreak.completed-workouts.v1'

function getLocalDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function isValidRecord(record) {
  return Boolean(
    record
    && typeof record === 'object'
    && typeof record.sessionId === 'string'
    && typeof record.completedAt === 'string'
    && Number.isFinite(Date.parse(record.completedAt))
    && typeof record.completedDate === 'string'
    && /^\d{4}-\d{2}-\d{2}$/.test(record.completedDate)
    && typeof record.title === 'string'
    && typeof record.goal === 'string'
    && Number.isInteger(record.totalSeconds)
    && record.totalSeconds > 0
    && Number.isInteger(record.activeSeconds)
    && record.activeSeconds > 0
    && record.activeSeconds <= record.totalSeconds
    && Number.isInteger(record.exerciseCount)
    && record.exerciseCount > 0
    && (record.setsCompleted === undefined || (
      Number.isInteger(record.setsCompleted)
      && record.setsCompleted > 0
    ))
    && (record.exerciseIds === undefined || (
      Array.isArray(record.exerciseIds)
      && record.exerciseIds.every((id) => typeof id === 'string')
    ))
    && ['gemini', 'local'].includes(record.source),
  )
}

function sortedUniqueRecords(records) {
  const newestFirst = [...records].sort((left, right) => right.completedAt.localeCompare(left.completedAt))
  const seen = new Set()
  return newestFirst.filter((record) => {
    if (seen.has(record.sessionId)) return false
    seen.add(record.sessionId)
    return true
  })
}

function recoverCorruptStorage(_storage, message) {
  return { history: [], warning: message }
}

export function loadWorkoutHistory() {
  try {
    const storage = globalThis.localStorage
    const raw = storage.getItem(STORAGE_KEY)
    if (raw === null) return { history: [], warning: '' }

    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch {
      return recoverCorruptStorage(storage, 'Saved workout history could not be read, so the dashboard is showing an empty history.')
    }

    if (!Array.isArray(parsed)) {
      return recoverCorruptStorage(storage, 'Saved workout history had an invalid format, so the dashboard is showing an empty history.')
    }

    const validRecords = parsed.filter(isValidRecord)
    const history = sortedUniqueRecords(validRecords)
    const wasRepaired = validRecords.length !== parsed.length || history.length !== validRecords.length

    if (wasRepaired) {
      return { history, warning: 'Some invalid or duplicate workout entries were ignored. Valid saved workouts are shown.' }
    }

    return { history, warning: '' }
  } catch {
    return {
      history: [],
      warning: 'Browser storage is unavailable. Progress will only last until this page is closed.',
    }
  }
}

export function createCompletedWorkoutRecord(workout, sessionId, completedAt = new Date()) {
  const exerciseIds = Array.isArray(workout.exerciseIds)
    ? [...new Set(workout.exerciseIds)]
    : [...new Set(workout.exercises
      .filter((exercise) => exercise.kind !== 'cooldown')
      .map((exercise) => exercise.exerciseId ?? exercise.id.replace(/-\d+$/, '')))]

  return {
    sessionId,
    completedAt: completedAt.toISOString(),
    completedDate: getLocalDateKey(completedAt),
    title: workout.title,
    goal: workout.preferences.goal,
    totalSeconds: workout.totalSeconds,
    activeSeconds: workout.activeSeconds,
    exerciseCount: exerciseIds.length,
    setsCompleted: workout.exercises
      .filter((exercise) => exercise.kind !== 'cooldown')
      .reduce((sum, exercise) => sum + (exercise.sets ?? 1), 0),
    exerciseIds,
    source: workout.source === 'gemini' ? 'gemini' : 'local',
  }
}

export function getCompletedExerciseIdsToday(history, date = new Date()) {
  const today = getLocalDateKey(date)
  return [...new Set(history
    .filter((record) => record.completedDate === today)
    .flatMap((record) => record.exerciseIds ?? []))]
}

export function saveCompletedWorkout(record) {
  const stored = loadWorkoutHistory()
  if (stored.history.some((item) => item.sessionId === record.sessionId)) {
    try {
      globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored.history))
    } catch {
      return {
        history: stored.history,
        warning: 'This workout is already counted, but browser storage could not repair the saved history.',
      }
    }
    return stored
  }

  const history = sortedUniqueRecords([record, ...stored.history])
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
    return { history, warning: stored.warning }
  } catch {
    return {
      history,
      warning: 'This workout is shown for this visit, but browser storage could not save it.',
    }
  }
}

