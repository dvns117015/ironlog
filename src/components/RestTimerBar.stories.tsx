import type { Meta, StoryObj } from '@storybook/react-vite'
import { RestTimerBar } from './RestTimerBar'

const meta: Meta<typeof RestTimerBar> = {
  title: 'Workout/RestTimerBar',
  component: RestTimerBar,
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof RestTimerBar>

export const HalfWay: Story = {
  args: {
    remaining: 45,
    total: 90,
    onAdjust: (d: number) => alert(`adjust ${d}s`),
    onRestart: () => alert('restart'),
    onCancel: () => alert('cancel'),
  },
}

export const AlmostDone: Story = {
  args: { ...HalfWay.args, remaining: 5, total: 90 },
}
