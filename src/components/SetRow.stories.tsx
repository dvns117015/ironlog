import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SetRow } from './SetRow'
import { newId } from '../lib/id'
import type { SetEntry } from '../types'

const meta: Meta<typeof SetRow> = {
  title: 'Workout/SetRow',
  component: SetRow,
}
export default meta
type Story = StoryObj<typeof SetRow>

function Interactive({ initial, isPr }: { initial: SetEntry; isPr?: boolean }) {
  const [set, setSet] = useState(initial)
  return (
    <SetRow
      index={0}
      set={set}
      isPr={!!isPr}
      onChange={(patch) => setSet((s) => ({ ...s, ...patch }))}
      onToggleDone={() => setSet((s) => ({ ...s, done: !s.done }))}
      onDelete={() => alert('delete set')}
    />
  )
}

export const NotDone: Story = {
  render: () => <Interactive initial={{ id: newId(), kg: 20, reps: 10, done: false }} />,
}

export const Done: Story = {
  render: () => <Interactive initial={{ id: newId(), kg: 22.5, reps: 10, done: true }} />,
}

export const PersonalRecord: Story = {
  render: () => <Interactive initial={{ id: newId(), kg: 60, reps: 5, done: true }} isPr />,
}
