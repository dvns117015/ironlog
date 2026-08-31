import type { ExerciseDef, ExerciseGroup, SetEntry, WorkoutSession } from '../types'
import { newId } from './id'

const INCREMENT_BY_GROUP: Record<ExerciseGroup, number> = {
  'Tạ đòn': 2.5,
  'Tạ đơn': 2,
  Máy: 2.5,
  Bodyweight: 0,
  Cardio: 0,
}

export function suggestSets(exercise: ExerciseDef, lastSession?: WorkoutSession): SetEntry[] {
  const lastExercise = lastSession?.exercises.find((e) => e.exerciseId === exercise.id)

  if (!lastExercise || lastExercise.sets.length === 0) {
    const defaultReps = exercise.group === 'Cardio' ? 1 : 10
    const defaultKg = exercise.group === 'Bodyweight' || exercise.group === 'Cardio' ? 0 : 20
    return Array.from({ length: 3 }, () => ({ id: newId(), kg: defaultKg, reps: defaultReps, done: false }))
  }

  const allDone = lastExercise.sets.every((s) => s.done)
  const increment = INCREMENT_BY_GROUP[exercise.group]

  return lastExercise.sets.map((s) => {
    if (allDone && increment > 0) {
      return { id: newId(), kg: s.kg + increment, reps: s.reps, done: false }
    }
    if (allDone && increment === 0) {
      return { id: newId(), kg: s.kg, reps: s.reps + 1, done: false }
    }
    return { id: newId(), kg: s.kg, reps: s.reps, done: false }
  })
}

export function suggestionNote(exercise: ExerciseDef, lastSession?: WorkoutSession): string | null {
  const lastExercise = lastSession?.exercises.find((e) => e.exerciseId === exercise.id)
  if (!lastExercise || lastExercise.sets.length === 0) return null
  const allDone = lastExercise.sets.every((s) => s.done)
  const increment = INCREMENT_BY_GROUP[exercise.group]
  if (allDone && increment > 0) return `Buổi trước xong hết → gợi ý +${increment}kg`
  if (allDone && increment === 0) return 'Buổi trước xong hết → gợi ý +1 rep'
  return 'Giữ mức buổi trước, cố gắng hoàn thành hết hiệp'
}
