import type { ExerciseDef, ProgramTemplate } from '../types'

export const EXERCISE_LIBRARY: ExerciseDef[] = [
  // Tạ đòn
  { id: 'bb-squat', name: 'Squat tạ đòn', group: 'Tạ đòn', muscle: 'Đùi trước', icon: '🏋️‍♂️' },
  { id: 'bb-bench', name: 'Đẩy ngực tạ đòn (Bench Press)', group: 'Tạ đòn', muscle: 'Ngực', icon: '🛏️' },
  { id: 'bb-deadlift', name: 'Deadlift', group: 'Tạ đòn', muscle: 'Lưng dưới / Đùi sau', icon: '🏋️' },
  { id: 'bb-ohp', name: 'Đẩy vai tạ đòn (Overhead Press)', group: 'Tạ đòn', muscle: 'Vai', icon: '🙆‍♂️' },
  { id: 'bb-row', name: 'Kéo lưng tạ đòn (Barbell Row)', group: 'Tạ đòn', muscle: 'Lưng xô', icon: '🚣' },
  { id: 'bb-frontsquat', name: 'Front Squat', group: 'Tạ đòn', muscle: 'Đùi trước', icon: '🏋️‍♂️' },
  { id: 'bb-hipthrust', name: 'Hip Thrust tạ đòn', group: 'Tạ đòn', muscle: 'Mông', icon: '🍑' },
  { id: 'bb-curl', name: 'Cuốn tay trước tạ đòn', group: 'Tạ đòn', muscle: 'Tay trước', icon: '💪' },

  // Tạ đơn
  { id: 'db-bench', name: 'Đẩy ngực tạ đơn', group: 'Tạ đơn', muscle: 'Ngực', icon: '🛏️' },
  { id: 'db-shoulder-press', name: 'Đẩy vai tạ đơn', group: 'Tạ đơn', muscle: 'Vai', icon: '🙆‍♂️' },
  { id: 'db-row', name: 'Kéo lưng tạ đơn (Single-arm Row)', group: 'Tạ đơn', muscle: 'Lưng xô', icon: '🚣' },
  { id: 'db-curl', name: 'Cuốn tay trước tạ đơn', group: 'Tạ đơn', muscle: 'Tay trước', icon: '💪' },
  { id: 'db-lateral', name: 'Nâng vai ngang (Lateral Raise)', group: 'Tạ đơn', muscle: 'Vai', icon: '🦅' },
  { id: 'db-lunge', name: 'Lunge tạ đơn', group: 'Tạ đơn', muscle: 'Đùi / Mông', icon: '🚶' },
  { id: 'db-flyes', name: 'Bay ngực tạ đơn (Chest Fly)', group: 'Tạ đơn', muscle: 'Ngực', icon: '🦋' },
  { id: 'db-tricep', name: 'Đẩy tay sau tạ đơn (Tricep Extension)', group: 'Tạ đơn', muscle: 'Tay sau', icon: '💪' },

  // Máy
  { id: 'm-legpress', name: 'Đạp đùi (Leg Press)', group: 'Máy', muscle: 'Đùi trước', icon: '🦵' },
  { id: 'm-latpull', name: 'Kéo xô (Lat Pulldown)', group: 'Máy', muscle: 'Lưng xô', icon: '⬇️' },
  { id: 'm-chestpress', name: 'Đẩy ngực máy (Chest Press)', group: 'Máy', muscle: 'Ngực', icon: '🛏️' },
  { id: 'm-legcurl', name: 'Gập gối (Leg Curl)', group: 'Máy', muscle: 'Đùi sau', icon: '🦵' },
  { id: 'm-legext', name: 'Duỗi gối (Leg Extension)', group: 'Máy', muscle: 'Đùi trước', icon: '🦵' },
  { id: 'm-cable-row', name: 'Kéo cáp ngồi (Seated Cable Row)', group: 'Máy', muscle: 'Lưng xô', icon: '🚣' },
  { id: 'm-pecdeck', name: 'Pec Deck', group: 'Máy', muscle: 'Ngực', icon: '🦋' },
  { id: 'm-cable-tricep', name: 'Kéo cáp tay sau (Tricep Pushdown)', group: 'Máy', muscle: 'Tay sau', icon: '💪' },

  // Bodyweight
  { id: 'bw-pullup', name: 'Hít xà (Pull-up)', group: 'Bodyweight', muscle: 'Lưng xô', icon: '🧗' },
  { id: 'bw-pushup', name: 'Hít đất (Push-up)', group: 'Bodyweight', muscle: 'Ngực', icon: '🤸' },
  { id: 'bw-dip', name: 'Xà kép (Dips)', group: 'Bodyweight', muscle: 'Ngực / Tay sau', icon: '🤸' },
  { id: 'bw-plank', name: 'Plank', group: 'Bodyweight', muscle: 'Bụng', icon: '🧘' },
  { id: 'bw-situp', name: 'Gập bụng (Sit-up)', group: 'Bodyweight', muscle: 'Bụng', icon: '🧘' },
  { id: 'bw-squat', name: 'Squat không tạ', group: 'Bodyweight', muscle: 'Đùi', icon: '🏋️‍♂️' },

  // Cardio
  { id: 'cd-run', name: 'Chạy bộ', group: 'Cardio', muscle: 'Tim mạch', icon: '🏃' },
  { id: 'cd-bike', name: 'Đạp xe', group: 'Cardio', muscle: 'Tim mạch', icon: '🚴' },
  { id: 'cd-row', name: 'Máy chèo thuyền (Rowing)', group: 'Cardio', muscle: 'Tim mạch', icon: '🚣' },
  { id: 'cd-jump', name: 'Nhảy dây', group: 'Cardio', muscle: 'Tim mạch', icon: '🪢' },
]

export const PROGRAM_TEMPLATES: ProgramTemplate[] = [
  {
    id: 'ppl-push',
    name: 'Push (Đẩy)',
    description: 'Ngực / Vai / Tay sau',
    exerciseIds: ['bb-bench', 'db-shoulder-press', 'db-lateral', 'm-pecdeck', 'm-cable-tricep'],
  },
  {
    id: 'ppl-pull',
    name: 'Pull (Kéo)',
    description: 'Lưng / Tay trước',
    exerciseIds: ['bb-row', 'bw-pullup', 'm-latpull', 'm-cable-row', 'db-curl'],
  },
  {
    id: 'ppl-legs',
    name: 'Legs (Chân)',
    description: 'Đùi / Mông / Bắp chân',
    exerciseIds: ['bb-squat', 'm-legpress', 'm-legcurl', 'm-legext', 'bb-hipthrust'],
  },
  {
    id: 'upper',
    name: 'Upper Body',
    description: 'Toàn bộ thân trên',
    exerciseIds: ['bb-bench', 'bb-row', 'db-shoulder-press', 'bw-pullup', 'db-curl'],
  },
  {
    id: 'lower',
    name: 'Lower Body',
    description: 'Toàn bộ thân dưới',
    exerciseIds: ['bb-squat', 'bb-deadlift', 'm-legpress', 'm-legcurl', 'bb-hipthrust'],
  },
  {
    id: 'fullbody',
    name: 'Full Body',
    description: 'Toàn thân cơ bản',
    exerciseIds: ['bb-squat', 'bb-bench', 'bb-row', 'db-shoulder-press', 'bw-plank'],
  },
  {
    id: '5x5',
    name: 'StrongLifts 5×5',
    description: 'Squat / Bench / Row (5 hiệp x 5 reps)',
    exerciseIds: ['bb-squat', 'bb-bench', 'bb-row'],
  },
]

export function findExercise(all: ExerciseDef[], id: string): ExerciseDef | undefined {
  return all.find((e) => e.id === id)
}
