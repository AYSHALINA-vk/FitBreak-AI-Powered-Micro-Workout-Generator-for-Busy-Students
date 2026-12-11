const restrictedEquipment = new Set(['barbell', 'squat rack', 'smith machine'])
const experiencedLevels = new Set(['intermediate', 'advanced'])

export function isExerciseSafeForPreferences(exercise, preferences) {
  const level = String(preferences.experience ?? preferences.level ?? '').trim().toLowerCase()
  const intensity = String(preferences.intensity ?? '').trim().toLowerCase()
  const experienced = experiencedLevels.has(level)
  const safetyRestricted = !experienced && (level === 'beginner' || intensity === 'low')
  const equipment = Array.isArray(exercise.equipment) ? exercise.equipment : []
  const needsAdvancedLoad = exercise.advancedOnly
    || equipment.some((tool) => restrictedEquipment.has(String(tool).trim().toLowerCase()))

  return !(safetyRestricted && needsAdvancedLoad)
}
