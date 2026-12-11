import { cooldownDatabase, exerciseDatabase } from '../data/exercises.js'
import { isExerciseSafeForPreferences } from './exerciseSafety.js'

const EXPERIENCE_RANK = { Beginner: 0, Intermediate: 1, Advanced: 2 }
const ACTIVE_TIME_SHARE = 0.75

function normalize(value) {
  return String(value ?? '').trim().toLowerCase()
}

function normalizeTool(value) {
  const tool = normalize(value)
  return tool === 'table' ? 'desk' : tool
}

function toolsMatch(exercise, selectedTools) {
  const selected = new Set((Array.isArray(selectedTools) ? selectedTools : []).map(normalizeTool))
  return (exercise.equipment ?? []).every((tool) => selected.has(normalizeTool(tool)))
}

function getTargetSeconds(time) {
  const minutes = Number.parseInt(time, 10)
  if (![5, 10, 15].includes(minutes)) {
    throw new Error('Choose 5, 10, or 15 minutes to generate a routine.')
  }
  return minutes * 60
}

function matchesChoices(exercise, input, { ignoreIntensity = false, ignoreGoal = false } = {}) {
  const experience = input.experience ?? input.level
  const location = input.location ?? input.environment
  const equipment = input.equipment
  const userLevel = EXPERIENCE_RANK[experience] ?? 0
  const minimumLevel = EXPERIENCE_RANK[exercise.minLevel] ?? 0

  return (
    (ignoreGoal || exercise.goals.some((goal) => normalize(goal) === normalize(input.goal)))
    && exercise.locations.some((place) => normalize(place) === normalize(location))
    && userLevel >= minimumLevel
    && toolsMatch(exercise, equipment)
    && isExerciseSafeForPreferences(exercise, input)
    && (ignoreIntensity || exercise.intensity.some((level) => normalize(level) === normalize(input.intensity)))
  )
}

function findExercises(input) {
  const toolFirst = (items) => items.sort((left, right) => Number(right.equipment.length > 0) - Number(left.equipment.length > 0))
  const exact = toolFirst(exerciseDatabase.filter((exercise) => matchesChoices(exercise, input)))
  if (exact.length > 0) return { exercises: exact, note: '', relaxed: {} }

  const withoutIntensity = toolFirst(exerciseDatabase.filter((exercise) => (
    matchesChoices(exercise, input, { ignoreIntensity: true })
  )))
  if (withoutIntensity.length > 0) {
    return {
      exercises: withoutIntensity,
      note: 'No exact match was available, so the intensity filter was relaxed.',
      relaxed: { ignoreIntensity: true },
    }
  }

  const withoutIntensityAndGoal = toolFirst(exerciseDatabase.filter((exercise) => (
    matchesChoices(exercise, input, { ignoreIntensity: true, ignoreGoal: true })
  )))
  if (withoutIntensityAndGoal.length > 0) {
    return {
      exercises: withoutIntensityAndGoal,
      note: 'No exact match was available, so the intensity and goal filters were relaxed.',
      relaxed: { ignoreIntensity: true, ignoreGoal: true },
    }
  }

  throw new Error('No exercises match the selected location, experience, and equipment. Try different preferences.')
}

function chooseExercise(exercises, cursor, previousId) {
  const available = exercises.filter((exercise) => exercise.id !== previousId)
  const pool = available.length > 0 ? available : exercises
  return pool[cursor % pool.length]
}

function buildSets(exercises, activeTargetSeconds) {
  const entries = []
  let activeSeconds = 0
  let cursor = 0
  let previousId = ''

  while (activeSeconds < activeTargetSeconds) {
    const exercise = chooseExercise(exercises, cursor, previousId)
    const setDuration = Math.max(1, Math.floor(exercise.durationSeconds || 45))
    const configuredSets = Math.max(1, Math.floor(exercise.sets || 1))
    const remaining = activeTargetSeconds - activeSeconds
    const setsForThisExercise = Math.max(1, Math.min(configuredSets, Math.floor(remaining / setDuration)))
    const adjustedFinalSet = setsForThisExercise === 1 && remaining < setDuration
    const actualDuration = adjustedFinalSet ? remaining : setDuration

    for (let setIndex = 0; setIndex < setsForThisExercise; setIndex += 1) {
      const durationSeconds = adjustedFinalSet && setIndex === 0 ? actualDuration : setDuration
      entries.push({
        id: `${exercise.id}-routine-${cursor + 1}-set-${setIndex + 1}`,
        exerciseId: exercise.id,
        name: exercise.name,
        kind: 'exercise',
        durationSeconds,
        setNumber: setIndex + 1,
        setCount: setsForThisExercise,
        sets: 1,
        instructions: exercise.instructions,
        restSeconds: Math.max(0, Math.floor(exercise.restSeconds ?? 15)),
        equipmentLabel: exercise.equipmentLabel ?? null,
        equipment: [...(exercise.equipment ?? [])],
        safetyTip: exercise.safetyTip ?? null,
        intervalStyle: exercise.intervalStyle ?? false,
      })
      activeSeconds += durationSeconds
    }

    previousId = exercise.id
    cursor += 1
  }

  return { entries, activeSeconds }
}

function addShortRests(entries, totalSeconds, activeSeconds) {
  const restBudget = totalSeconds - activeSeconds
  const gapCount = Math.max(0, entries.length - 1)

  if (gapCount === 0) {
    entries[0].restSeconds = restBudget
    return restBudget
  }

  const gaps = entries.slice(0, gapCount)
  const weights = gaps.map((entry) => Math.max(0, Math.floor(entry.restSeconds ?? 0)))
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0)
  const normalizedWeights = weightSum > 0 ? weights : weights.map(() => 1)
  const totalWeight = weightSum > 0 ? weightSum : gapCount
  const shares = normalizedWeights.map((weight) => restBudget * weight / totalWeight)
  let secondsLeft = restBudget
  shares.forEach((share, index) => {
    const allocated = Math.floor(share)
    gaps[index].restSeconds = allocated
    secondsLeft -= allocated
  })
  const remainderOrder = shares
    .map((share, index) => ({ index, remainder: share - Math.floor(share) }))
    .sort((left, right) => right.remainder - left.remainder)
  for (let index = 0; secondsLeft > 0; index += 1) {
    gaps[remainderOrder[index % gapCount].index].restSeconds += 1
    secondsLeft -= 1
  }

  return restBudget
}

export function generateRoutine(input) {
  const totalSeconds = getTargetSeconds(input.time)
  const { exercises: matchingExercises, note, relaxed } = findExercises(input)
  const minutes = Number.parseInt(input.time, 10)
  const cooldownSeconds = minutes === 5 ? 30 : minutes === 10 ? 45 : 60
  const cooldown = cooldownDatabase.find((exercise) => matchesChoices(exercise, input, relaxed))
  if (!cooldown) {
    throw new Error('No cooldown matches the selected location and experience. Try different preferences.')
  }

  const activeTargetSeconds = Math.floor((totalSeconds - cooldownSeconds) * ACTIVE_TIME_SHARE)
  const { entries, activeSeconds: movementSeconds } = buildSets(matchingExercises, activeTargetSeconds)
  entries.push({
    id: `cooldown-${cooldown.id}`,
    name: cooldown.name,
    kind: 'cooldown',
    durationSeconds: cooldownSeconds,
    setNumber: 1,
    setCount: 1,
    sets: 1,
    instructions: cooldown.instructions,
    restSeconds: 0,
    equipmentLabel: null,
    equipment: [],
  })
  const activeSeconds = movementSeconds + cooldownSeconds
  const restSeconds = addShortRests(entries, totalSeconds, activeSeconds)
  const location = input.location ?? input.environment
  const experience = input.experience ?? input.level

  return {
    title: `${input.goal} break`,
    totalSeconds: activeSeconds + restSeconds,
    activeSeconds,
    restSeconds,
    safetyNote: 'Move at a comfortable pace and stop if anything hurts.',
    preferences: {
      time: input.time,
      goal: input.goal,
      environment: location,
      level: experience,
      equipment: Array.isArray(input.equipment) ? [...input.equipment] : [],
      equipmentAvailability: input.equipmentAvailability ?? 'None',
      intensity: input.intensity,
    },
    exercises: entries,
    source: 'local',
    note,
  }
}

export default generateRoutine
