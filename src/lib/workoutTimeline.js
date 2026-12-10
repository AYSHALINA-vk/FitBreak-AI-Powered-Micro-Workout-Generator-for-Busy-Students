export function createWorkoutTimeline(workout) {
  return workout.exercises.flatMap((exercise, exerciseIndex) => {
    const segments = [{
      id: `${exercise.id}-movement`,
      phase: exercise.kind === 'cooldown' ? 'cooldown' : 'exercise',
      exercise,
      exerciseIndex,
      durationSeconds: exercise.durationSeconds,
    }]

    if (exercise.restSeconds > 0) {
      segments.push({
        id: `${exercise.id}-rest`,
        phase: 'rest',
        exercise,
        exerciseIndex,
        nextExercise: workout.exercises[exerciseIndex + 1] ?? null,
        durationSeconds: exercise.restSeconds,
      })
    }

    return segments
  })
}

export function createTimerState(timeline, now = Date.now()) {
  if (timeline.length === 0) {
    return { segmentIndex: 0, deadline: null, remainingMs: 0, paused: false, completed: true, skippedToEnd: false }
  }

  const remainingMs = timeline[0].durationSeconds * 1000
  return {
    segmentIndex: 0,
    deadline: now + remainingMs,
    remainingMs,
    paused: false,
    completed: false,
    skippedToEnd: false,
  }
}

export function advanceTimerToNow(timer, timeline, now = Date.now()) {
  if (timer.paused || timer.completed || timer.deadline === null) return timer

  let segmentIndex = timer.segmentIndex
  let deadline = timer.deadline

  while (segmentIndex < timeline.length && now >= deadline) {
    segmentIndex += 1
    if (segmentIndex >= timeline.length) {
      return {
        segmentIndex: timeline.length,
        deadline: null,
        remainingMs: 0,
        paused: false,
        completed: true,
        skippedToEnd: false,
      }
    }
    deadline += timeline[segmentIndex].durationSeconds * 1000
  }

  return {
    ...timer,
    segmentIndex,
    deadline,
    remainingMs: Math.max(0, deadline - now),
  }
}

export function moveToSegment(timer, segmentIndex, timeline, now = Date.now()) {
  if (segmentIndex >= timeline.length) {
    return {
      segmentIndex: timeline.length,
      deadline: null,
      remainingMs: 0,
      paused: false,
      completed: true,
      skippedToEnd: true,
    }
  }

  const remainingMs = timeline[segmentIndex].durationSeconds * 1000
  return {
    segmentIndex,
    deadline: timer.paused ? null : now + remainingMs,
    remainingMs,
    paused: timer.paused,
    completed: false,
    skippedToEnd: false,
  }
}

