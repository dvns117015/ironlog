import type { Meta, StoryObj } from '@storybook/react-vite'
import { StreakBadge } from './StreakBadge'

const meta: Meta<typeof StreakBadge> = {
  title: 'Dashboard/StreakBadge',
  component: StreakBadge,
}
export default meta
type Story = StoryObj<typeof StreakBadge>

export const NoStreak: Story = { args: { streak: 0 } }
export const ThreeDays: Story = { args: { streak: 3 } }
export const LongStreak: Story = { args: { streak: 42 } }
