import type { ExerciseDef, WorkoutSession } from '../types'

export interface SessionRow {
  id: string
  user_id: string
  program_name: string | null
  date: string
  started_at: number
  ended_at: number | null
  duration_sec: number
  exercises: WorkoutSession['exercises']
}

export function sessionToRow(userId: string, s: WorkoutSession): Omit<SessionRow, 'user_id'> & { user_id: string } {
  return {
    id: s.id,
    user_id: userId,
    program_name: s.programName ?? null,
    date: s.date,
    started_at: s.startedAt,
    ended_at: s.endedAt ?? null,
    duration_sec: s.durationSec,
    exercises: s.exercises,
  }
}

export function rowToSession(r: SessionRow): WorkoutSession {
  return {
    id: r.id,
    programName: r.program_name ?? undefined,
    date: r.date,
    startedAt: r.started_at,
    endedAt: r.ended_at ?? undefined,
    durationSec: r.duration_sec,
    exercises: r.exercises,
  }
}

export interface CustomExerciseRow {
  id: string
  user_id: string
  name: string
  group: string
  muscle: string
  icon: string
}

export function customExerciseToRow(userId: string, e: ExerciseDef): CustomExerciseRow {
  return { id: e.id, user_id: userId, name: e.name, group: e.group, muscle: e.muscle, icon: e.icon }
}

export function rowToCustomExercise(r: CustomExerciseRow): ExerciseDef {
  return { id: r.id, name: r.name, group: r.group as ExerciseDef['group'], muscle: r.muscle, icon: r.icon, custom: true }
}
