export type ExerciseGroup = 'Tạ đòn' | 'Tạ đơn' | 'Máy' | 'Bodyweight' | 'Cardio'

export interface ExerciseDef {
  id: string
  name: string
  group: ExerciseGroup
  muscle: string
  icon: string
  custom?: boolean
}

export interface SetEntry {
  id: string
  kg: number
  reps: number
  done: boolean
}

export interface WorkoutExercise {
  id: string
  exerciseId: string
  name: string
  muscle: string
  icon: string
  sets: SetEntry[]
}

export interface WorkoutSession {
  id: string
  programName?: string
  date: string // ISO date (yyyy-mm-dd) of session
  startedAt: number // epoch ms
  endedAt?: number // epoch ms
  durationSec: number
  exercises: WorkoutExercise[]
}

export interface UserData {
  sessions: WorkoutSession[]
  customExercises: ExerciseDef[]
  restDays: string[] // ISO dates marked as intentional rest days
}

export interface ProgramTemplate {
  id: string
  name: string
  description: string
  exerciseIds: string[]
}
