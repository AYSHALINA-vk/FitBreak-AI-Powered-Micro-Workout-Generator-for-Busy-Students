import { cooldownDatabase, exerciseDatabase } from '../data/exercises.js'
import { isExerciseSafeForPreferences } from './exerciseSafety.js'

function normalizeTool(value) {
  const normalized = String(value ?? '').trim().toLowerCase()
  return normalized === 'table' ? 'desk' : normalized
}

function equipmentMatches(exercise, selectedTools) {
  const selected = new Set((Array.isArray(selectedTools) ? selectedTools : []).map(normalizeTool))
  return (exercise.equipment ?? []).every((tool) => selected.has(normalizeTool(tool)))
}

const intensityRestSeconds = {
  Low: 20,
  Medium: 15,
  High: 10,
}

const levelCues = {
  Beginner: 'Keep the movement gentle and use a comfortable range.',
  Intermediate: 'Keep a steady rhythm and focus on smooth form.',
  Advanced: 'Use controlled full-range movement; slow down if form changes.',
}

const intensityCues = {
  Low: 'Move at an easy pace and take the full rest interval.',
  Medium: 'Use a steady, moderate pace and keep each repetition controlled.',
  High: 'Move with purpose without jumping; stop if your form becomes uncomfortable.',
}

const durationSeconds = (timeChoice) => {
  const minutes = Number.parseInt(timeChoice, 10)
  if (![5, 10, 15].includes(minutes)) {
    throw new Error('Choose a workout time of 5, 10, or 15 minutes.')
  }
  return minutes * 60
}

export function getEligibleExercises(preferences) {
  return exerciseDatabase.filter((exercise) => (
    exercise.goals.includes(preferences.goal)
    && exercise.environments.includes(preferences.environment)
    && exercise.levels.includes(preferences.level)
    && exercise.intensities.includes(preferences.intensity)
    && equipmentMatches(exercise, preferences.equipment)
    && isExerciseSafeForPreferences(exercise, preferences)
  ))
}

export function getEligibleCooldowns(preferences) {
  return cooldownDatabase.filter((item) => (
    item.goals.includes(preferences.goal)
    && item.environments.includes(preferences.environment)
    && equipmentMatches(item, preferences.equipment)
  ))
}

function selectExercises(preferences, count) {
  const matching = getEligibleExercises(preferences)
  if (matching.length === 0) throw new Error('No local exercises match those preferences yet.')

  const equipmentMoves = matching.filter((exercise) => exercise.requiresEquipment)
  const selected = []
  let cursor = 0

  for (let index = 0; index < count; index += 1) {
    const pool = preferences.equipment?.length > 0 && index === 0 && equipmentMoves.length > 0
      ? equipmentMoves
      : matching
    let candidate = pool[cursor % pool.length]
    let attempts = 0

    while (selected.at(-1)?.id === candidate.id && attempts < pool.length) {
      cursor += 1
      candidate = pool[cursor % pool.length]
      attempts += 1
    }

    selected.push(candidate)
    cursor += 1
  }

  return selected
}

export function makeInstructions(exercise, preferences) {
  return [
    ...exercise.instructions,
    levelCues[preferences.level],
    intensityCues[preferences.intensity],
  ]
}

export function generateWorkout(preferences) {
  const totalSeconds = durationSeconds(preferences.time)
  const minutes = totalSeconds / 60
  const exerciseCount = Math.round(minutes * 0.8)
  const restSeconds = intensityRestSeconds[preferences.intensity]
  const cooldown = getEligibleCooldowns(preferences)[0]

  if (!cooldown || !restSeconds) {
    throw new Error('Choose valid workout preferences to generate a routine.')
  }

  const cooldownSeconds = minutes === 5 ? 30 : minutes === 10 ? 45 : 60
  const totalRestSeconds = exerciseCount * restSeconds
  const movementSeconds = totalSeconds - cooldownSeconds - totalRestSeconds
  const baseMovementSeconds = Math.floor(movementSeconds / exerciseCount)
  const extraMovementSeconds = movementSeconds % exerciseCount
  const selected = selectExercises(preferences, exerciseCount)

  const exercises = selected.map((exercise, index) => ({
    id: `${exercise.id}-${index + 1}`,
    name: exercise.name,
    durationSeconds: baseMovementSeconds + (index < extraMovementSeconds ? 1 : 0),
    instructions: makeInstructions(exercise, preferences),
    restSeconds,
    equipmentLabel: exercise.requiresEquipment ? exercise.equipmentLabel : null,
    equipment: [...(exercise.equipment ?? [])],
    safetyTip: exercise.safetyTip ?? null,
    intervalStyle: exercise.intervalStyle ?? false,
    kind: 'exercise',
  }))

  exercises.push({
    id: cooldown.id,
    name: cooldown.name,
    durationSeconds: cooldownSeconds,
    instructions: [
      ...cooldown.instructions,
      'Keep every stretch gentle and stop if it causes pain.',
    ],
    restSeconds: 0,
    equipmentLabel: null,
    equipment: [],
    kind: 'cooldown',
  })

  const activeSeconds = exercises.reduce((sum, exercise) => sum + exercise.durationSeconds, 0)
  const includedRestSeconds = exercises.reduce((sum, exercise) => sum + exercise.restSeconds, 0)

  return {
    title: `${preferences.goal} break`,
    totalSeconds: activeSeconds + includedRestSeconds,
    activeSeconds,
    restSeconds: includedRestSeconds,
    safetyNote: 'Move at a comfortable pace and stop if anything hurts.',
    preferences: { ...preferences },
    exercises,
  }
}
