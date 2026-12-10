import { generateWorkout, getEligibleCooldowns, getEligibleExercises, makeInstructions } from './generateWorkout.js'

export const GEMINI_MODEL = 'gemini-3.8-flash'
const REQUEST_TIMEOUT_MS = 15_000
const MAX_REST_SECONDS = 120

const workoutResponseSchema = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    totalSeconds: { type: 'integer' },
    safetyNote: { type: 'string' },
    exercises: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          kind: { type: 'string', enum: ['exercise', 'cooldown'] },
          durationSeconds: { type: 'integer' },
          instructions: { type: 'array', items: { type: 'string' } },
          restSeconds: { type: 'integer' },
        },
        required: ['id', 'kind', 'durationSeconds', 'instructions', 'restSeconds'],
      },
    },
  },
  required: ['title', 'totalSeconds', 'safetyNote', 'exercises'],
}

const unsafeTextPattern = /\b(push through|ignore (pain|discomfort)|treat(?:ment)?|diagnos(?:e|is)|rehabilitat(?:e|ion)|cure|injur(?:y|ies)|burpees?|handstands?|jumping jacks|maximum effort|as fast as possible)\b/i

export class GeminiWorkoutError extends Error {
  constructor(reason) {
    super(reason)
    this.name = 'GeminiWorkoutError'
    this.reason = reason
  }
}

function workoutTargetSeconds(preferences) {
  const minutes = Number.parseInt(preferences.time, 10)
  if (![5, 10, 15].includes(minutes)) throw new GeminiWorkoutError('bad-output')
  return minutes * 60
}

function assertText(value, min, max) {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max
}

function validateInstructions(instructions) {
  return Array.isArray(instructions)
    && instructions.length >= 2
    && instructions.length <= 6
    && instructions.every((instruction) => (
      assertText(instruction, 3, 180)
    ))
}

function validateResponse(response, preferences) {
  const targetSeconds = workoutTargetSeconds(preferences)
  const movementCount = Math.round((targetSeconds / 60) * 0.8)
  const expectedCount = movementCount + 1

  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    throw new GeminiWorkoutError('bad-output')
  }
  if (!assertText(response.title, 3, 64) || unsafeTextPattern.test(response.title)) {
    throw new GeminiWorkoutError('bad-output')
  }
  if (!assertText(response.safetyNote, 8, 220) || unsafeTextPattern.test(response.safetyNote)) {
    throw new GeminiWorkoutError('unsafe-output')
  }
  if (!Number.isInteger(response.totalSeconds) || !Array.isArray(response.exercises) || response.exercises.length !== expectedCount) {
    throw new GeminiWorkoutError('bad-output')
  }

  const eligible = [
    ...getEligibleExercises(preferences).map((exercise) => ({ ...exercise, kind: 'exercise' })),
    ...getEligibleCooldowns(preferences).map((exercise) => ({ ...exercise, kind: 'cooldown' })),
  ]
  const eligibleById = new Map(eligible.map((exercise) => [exercise.id, exercise]))
  let cooldownCount = 0

  const exercises = response.exercises.map((exercise, index) => {
    if (!exercise || typeof exercise !== 'object' || Array.isArray(exercise)) {
      throw new GeminiWorkoutError('bad-output')
    }
    if (!assertText(exercise.id, 2, 80)
      || !['exercise', 'cooldown'].includes(exercise.kind)
      || !Number.isInteger(exercise.durationSeconds)
      || exercise.durationSeconds < 10
      || exercise.durationSeconds > 240
      || !Number.isInteger(exercise.restSeconds)
      || exercise.restSeconds < 0
      || exercise.restSeconds > MAX_REST_SECONDS
      || !validateInstructions(exercise.instructions)) {
      throw new GeminiWorkoutError('bad-output')
    }
    if (exercise.instructions.some((instruction) => unsafeTextPattern.test(instruction))) {
      throw new GeminiWorkoutError('unsafe-output')
    }

    const trustedExercise = eligibleById.get(exercise.id)
    if (!trustedExercise || trustedExercise.kind !== exercise.kind) {
      throw new GeminiWorkoutError('unsafe-output')
    }
    if (exercise.kind === 'cooldown') {
      cooldownCount += 1
      if (index !== response.exercises.length - 1 || exercise.restSeconds !== 0) {
        throw new GeminiWorkoutError('bad-output')
      }
    } else if (index === response.exercises.length - 1) {
      throw new GeminiWorkoutError('bad-output')
    }

    return {
      id: `${trustedExercise.id}-${index + 1}`,
      name: trustedExercise.name,
      kind: trustedExercise.kind,
      durationSeconds: exercise.durationSeconds,
      instructions: trustedExercise.kind === 'cooldown'
        ? [...trustedExercise.instructions, 'Keep every stretch gentle and stop if it causes pain.']
        : makeInstructions(trustedExercise, preferences),
      restSeconds: exercise.restSeconds,
      equipmentLabel: trustedExercise.requiresEquipment ? trustedExercise.equipmentLabel : null,
    }
  })

  if (cooldownCount !== 1) throw new GeminiWorkoutError('bad-output')

  const componentSeconds = exercises.reduce(
    (sum, exercise) => sum + exercise.durationSeconds + exercise.restSeconds,
    0,
  )
  if (Math.abs(response.totalSeconds - componentSeconds) > 1
    || Math.abs(componentSeconds - targetSeconds) > 10) {
    throw new GeminiWorkoutError('bad-duration')
  }

  normalizeRests(exercises, targetSeconds - componentSeconds)

  const activeSeconds = exercises.reduce((sum, exercise) => sum + exercise.durationSeconds, 0)
  const restSeconds = exercises.reduce((sum, exercise) => sum + exercise.restSeconds, 0)

  return {
    title: response.title.trim(),
    totalSeconds: activeSeconds + restSeconds,
    activeSeconds,
    restSeconds,
    safetyNote: 'Move at a comfortable pace and stop if anything hurts.',
    preferences: { ...preferences },
    exercises,
    source: 'gemini',
  }
}

function normalizeRests(exercises, difference) {
  let remaining = Math.abs(difference)
  const restable = exercises.filter((exercise) => exercise.kind === 'exercise').reverse()

  for (const exercise of restable) {
    if (remaining === 0) break
    if (difference > 0) {
      const increase = Math.min(remaining, MAX_REST_SECONDS - exercise.restSeconds)
      exercise.restSeconds += increase
      remaining -= increase
    } else {
      const decrease = Math.min(remaining, exercise.restSeconds)
      exercise.restSeconds -= decrease
      remaining -= decrease
    }
  }

  if (remaining !== 0) throw new GeminiWorkoutError('bad-duration')
}

function classifyApiError(error, timedOut) {
  if (timedOut || /timeout|timed out|abort/i.test(error?.message ?? '')) {
    return new GeminiWorkoutError('timeout')
  }

  const status = String(error?.status ?? error?.statusCode ?? error?.response?.status ?? '')
  const code = String(error?.code ?? error?.error?.status ?? '')
  const message = String(error?.message ?? '')
  if (status === '429' || /429|quota|resource_exhausted|rate.?limit/i.test(`${status} ${code} ${message}`)) {
    return new GeminiWorkoutError('quota')
  }
  return new GeminiWorkoutError('unavailable')
}

function makePrompt(preferences) {
  const options = [
    ...getEligibleExercises(preferences).map(({ id, name }) => ({ id, name, kind: 'exercise' })),
    ...getEligibleCooldowns(preferences).map(({ id, name }) => ({ id, name, kind: 'cooldown' })),
  ]
  const targetSeconds = workoutTargetSeconds(preferences)
  const movementCount = Math.round((targetSeconds / 60) * 0.8)

  return [
    'Create one short, low-impact movement break as a JSON object matching the response schema.',
    'Only use the supplied allowed exercise IDs and kinds. Include exactly the requested number of movements followed by exactly one cooldown.',
    'Use whole-number seconds. The total of all durationSeconds and restSeconds must equal totalSeconds and be within 10 seconds of the target.',
    'Do not invent exercises, equipment, medical advice, rehabilitation claims, or unsafe instructions.',
    `Preferences: ${JSON.stringify(preferences)}. Target: ${targetSeconds} seconds. Movement count: ${movementCount}.`,
    `Allowed exercises: ${JSON.stringify(options)}.`,
    'For each entry, include 2-4 concise, safe instruction steps. Cooldown must be last and have restSeconds 0.',
  ].join('\n')
}

export async function generateGeminiWorkout(preferences) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim()
  if (!apiKey) throw new GeminiWorkoutError('missing-key')

  const { GoogleGenAI } = await import('@google/genai')
  const ai = new GoogleGenAI({ apiKey })
  const controller = new AbortController()
  let timedOut = false
  const timeoutId = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, REQUEST_TIMEOUT_MS)

  let interaction
  try {
    interaction = await ai.interactions.create({
      model: GEMINI_MODEL,
      input: makePrompt(preferences),
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: workoutResponseSchema,
      },
    }, {
      timeout_ms: REQUEST_TIMEOUT_MS,
      fetch_options: { signal: controller.signal },
    })
  } catch (error) {
    throw classifyApiError(error, timedOut)
  } finally {
    clearTimeout(timeoutId)
  }

  if (typeof interaction?.output_text !== 'string') {
    throw new GeminiWorkoutError('bad-output')
  }

  let response
  try {
    response = JSON.parse(interaction.output_text)
  } catch {
    throw new GeminiWorkoutError('bad-output')
  }

  return validateResponse(response, preferences)
}

export function fallbackMessage(error) {
  switch (error?.reason) {
    case 'missing-key':
      return 'Gemini is not configured. Showing a workout from the local exercise library.'
    case 'timeout':
      return 'Gemini took too long to respond. Showing a workout from the local exercise library.'
    case 'quota':
      return 'Gemini quota is unavailable right now. Showing a workout from the local exercise library.'
    case 'unsafe-output':
      return 'Gemini returned a workout that did not pass safety checks. Showing a workout from the local exercise library.'
    case 'bad-duration':
      return 'Gemini returned a workout with the wrong total time. Showing a workout from the local exercise library.'
    case 'bad-output':
      return 'Gemini returned an invalid workout. Showing a workout from the local exercise library.'
    default:
      return 'Gemini is unavailable right now. Showing a workout from the local exercise library.'
  }
}

export function generateLocalFallback(preferences) {
  return { ...generateWorkout(preferences), source: 'local' }
}
